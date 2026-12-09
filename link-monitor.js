/*
 * Content Monitor - مراقب المحتوى للموقع
 * يراقب حقول الإدخال ويمنع إرسال الروابط المشبوهة والكلمات غير اللائقة.
 */
(function () {
  "use strict";

  const CONFIG = {
    detectLinks: true,
    detectProfanity: true,
    trustedDomains: [],
    urlShorteners: [
      "bit.ly", "tinyurl.com", "t.co", "goo.gl", "ow.ly", "is.gd",
      "buff.ly", "cutt.ly", "shorte.st", "adf.ly", "rebrand.ly",
      "tiny.cc", "rb.gy", "shorturl.at", "v.gd", "s.id", "lnkd.in",
    ],
    suspiciousTlds: [
      "xyz", "top", "click", "link", "gq", "tk", "ml", "cf", "ga",
      "work", "loan", "win", "download", "review", "party", "icu",
    ],
    phishingKeywords: [
      "verify-account", "login-secure", "confirm-identity", "update-billing",
      "free-gift", "claim-reward", "wallet-connect", "account-suspended",
      "urgent-action", "password-reset-now",
    ],
    debounceDelay: 300,
    excludeSelectors: [],
    messages: {
      link: "تم رصد رابط يبدو مشبوهاً، تأكد من صحته أو أزله.",
      profanity: "تم رصد كلمة غير لائقة، الرجاء تعديل النص.",
    },
    alertStyle: "inline",
    debugLog: false,
  };

  const BAD_WORDS = [
    "damn", "shit", "fuck", "bitch", "asshole", "bastard",
    "كلب", "حمار", "غبي جدا", "احمق",
  ];

  const reportedProfanity = new WeakMap();

  function getAccountKey() {
    const candidateKeys = ["authUser", "userData", "user", "currentUser", "sessionUser", "loggedInUser"];
    for (const key of candidateKeys) {
      try {
        const rawValue = localStorage.getItem(key);
        if (!rawValue) continue;
        const parsed = JSON.parse(rawValue);
        const user = parsed?.user || parsed?.data || parsed?.profile || parsed;
        const accountKey = user?.uid || user?.email;
        if (accountKey) return String(accountKey);
      } catch (_) {
        // تجاهل بيانات التخزين غير الصالحة وانتقل إلى المفتاح التالي.
      }
    }
    return "anonymous";
  }

  function recordProfanityViolation(element, text) {
    const fingerprint = normalizeText(text);
    if (reportedProfanity.get(element) === fingerprint) return;
    reportedProfanity.set(element, fingerprint);

    try {
      const stored = JSON.parse(localStorage.getItem("accountContentWarnings") || "{}");
      const accountKey = getAccountKey();
      const warnings = Array.isArray(stored[accountKey]) ? stored[accountKey] : [];
      warnings.push({ type: "profanity", createdAt: new Date().toISOString() });
      stored[accountKey] = warnings.slice(-50);
      localStorage.setItem("accountContentWarnings", JSON.stringify(stored));
      window.dispatchEvent(new CustomEvent("accountcontentwarning"));
    } catch (_) {
      // لا تمنع المراقبة عمل الحقول عند تعذر الوصول إلى التخزين المحلي.
    }
  }

  const URL_REGEX =
    /(https?:\/\/[^\s]+)|(www\.[^\s]+)|([a-zA-Z0-9-]+\.(com|net|org|io|co|sa|ae|gov|edu|info|biz|me|app|xyz|top|click|link|gq|tk|ml|cf|ga|work|loan|win|download|review|party|icu)(\/[^\s]*)?)/gi;

  function debounce(fn, delay) {
    let timer;
    return function (...args) {
      clearTimeout(timer);
      timer = setTimeout(() => fn.apply(this, args), delay);
    };
  }

  function normalizeText(text) {
    let normalized = text.toLowerCase();
    normalized = normalized.replace(
      /([a-zA-Z\u0600-\u06FF])[\s\-_.*]+(?=[a-zA-Z\u0600-\u06FF])/g,
      "$1"
    );
    const leetMap = { "0": "o", "1": "i", "3": "e", "4": "a", "5": "s", "7": "t", "@": "a", "$": "s" };
    normalized = normalized.replace(/[013457@$]/g, (character) => leetMap[character] || character);
    return normalized.replace(/(.)\1{2,}/g, "$1$1");
  }

  function containsProfanity(text) {
    if (!CONFIG.detectProfanity) return false;
    const normalized = normalizeText(text);
    return BAD_WORDS.some((word) => {
      const escaped = normalizeText(word).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      return new RegExp(escaped, "i").test(normalized);
    });
  }

  function extractDomain(url) {
    try {
      const normalized = /^https?:\/\//i.test(url) ? url : "http://" + url;
      return new URL(normalized).hostname.toLowerCase();
    } catch (_) {
      return url.toLowerCase();
    }
  }

  function isTrustedDomain(domain) {
    return CONFIG.trustedDomains.some((trusted) => {
      const normalized = trusted.toLowerCase();
      return domain === normalized || domain.endsWith("." + normalized);
    });
  }

  function isSuspiciousLink(url) {
    const domain = extractDomain(url);
    if (isTrustedDomain(domain)) return false;
    if (CONFIG.urlShorteners.some((shortener) => domain === shortener || domain.endsWith("." + shortener))) return true;
    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(domain)) return true;

    const tldMatch = domain.match(/\.([a-z]+)$/);
    if (tldMatch && CONFIG.suspiciousTlds.includes(tldMatch[1])) return true;
    if (CONFIG.phishingKeywords.some((keyword) => url.toLowerCase().includes(keyword))) return true;
    if ((domain.match(/\./g) || []).length >= 4) return true;
    return domain.includes("xn--");
  }

  function containsSuspiciousLink(text) {
    if (!CONFIG.detectLinks) return false;
    const matches = text.match(URL_REGEX);
    return Boolean(matches && matches.some(isSuspiciousLink));
  }

  function showWarning(element, message) {
    if (CONFIG.debugLog) console.warn("[Content Monitor]", message, element);
    if (CONFIG.alertStyle === "alert") {
      alert(message);
      return;
    }

    let warning = element._monitorWarningEl;
    if (!warning) {
      warning = document.createElement("div");
      warning.style.cssText = "color:#d32f2f;font-size:13px;margin-top:4px;font-family:sans-serif";
      element.insertAdjacentElement("afterend", warning);
      element._monitorWarningEl = warning;
    }
    warning.textContent = message;
    warning.style.display = "block";
    clearTimeout(warning._hideTimer);
    warning._hideTimer = setTimeout(() => { warning.style.display = "none"; }, 4000);
  }

  function clearWarning(element) {
    if (element._monitorWarningEl) element._monitorWarningEl.style.display = "none";
  }

  function checkContent(element) {
    const text = element.value !== undefined ? element.value : element.textContent || "";
    if (!text.trim()) {
      clearWarning(element);
      return false;
    }
    if (containsSuspiciousLink(text)) {
      showWarning(element, CONFIG.messages.link);
      return true;
    }
    if (containsProfanity(text)) {
      showWarning(element, CONFIG.messages.profanity);
      recordProfanityViolation(element, text);
      return true;
    }
    clearWarning(element);
    return false;
  }

  function isExcluded(element) {
    return CONFIG.excludeSelectors.some((selector) => element.matches(selector));
  }

  function attachMonitor(element) {
    if (element._monitorAttached || isExcluded(element)) return;
    const tag = element.tagName.toLowerCase();
    if (tag !== "input" && tag !== "textarea" && !element.isContentEditable) return;

    element._monitorAttached = true;
    element.addEventListener("input", debounce(() => checkContent(element), CONFIG.debounceDelay));
    element.addEventListener("paste", () => setTimeout(() => checkContent(element), 50));

    const form = element.closest("form");
    if (form && !form._monitorAttached) {
      form._monitorAttached = true;
      form.addEventListener("submit", (event) => {
        const invalidField = Array.from(form.querySelectorAll("input, textarea, [contenteditable]")).find(checkContent);
        if (invalidField) {
          event.preventDefault();
          event.stopPropagation();
          invalidField.focus();
        }
      });
    }
  }

  function scanAndAttach(root = document) {
    const selector = "input, textarea, [contenteditable]";
    if (root.matches && root.matches(selector)) attachMonitor(root);
    root.querySelectorAll(selector).forEach(attachMonitor);
  }

  function observeDynamicContent() {
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => mutation.addedNodes.forEach((addedElement) => {
        if (addedElement.nodeType === 1) scanAndAttach(addedElement);
      }));
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  function init() {
    scanAndAttach();
    observeDynamicContent();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }

  window.ContentMonitor = {
    config: CONFIG,
    rescan: scanAndAttach,
  };
})();
