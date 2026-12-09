import { initializeApp } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyCiwkEOGzJwplGbdGd35oVk-54fMz0T838",
    authDomain: "poch-ntification.firebaseapp.com",
    databaseURL: "https://poch-ntification-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "poch-ntification",
    storageBucket: "poch-ntification.firebasestorage.app",
    messagingSenderId: "169375707704",
    appId: "1:169375707704:web:cff7f29e9bbaf40ea72ccd",
    measurementId: "G-X3C2EDECME"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

function createOverlay() {
    const overlay = document.createElement('div');
    overlay.id = 'auth-guard-overlay';
    overlay.style.position = 'fixed';
    overlay.style.inset = '0';
    overlay.style.display = 'flex';
    overlay.style.alignItems = 'center';
    overlay.style.justifyContent = 'center';
    overlay.style.padding = '24px';
    overlay.style.background = 'rgba(15, 23, 42, 0.62)';
    overlay.style.backdropFilter = 'blur(12px)';
    overlay.style.webkitBackdropFilter = 'blur(12px)';
    overlay.style.zIndex = '99999';
    overlay.style.fontFamily = "system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

    const card = document.createElement('div');
    card.style.width = '100%';
    card.style.maxWidth = '430px';
    card.style.background = 'linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)';
    card.style.border = '1px solid rgba(148, 163, 184, 0.35)';
    card.style.borderRadius = '24px';
    card.style.boxShadow = '0 24px 80px rgba(15, 23, 42, 0.28)';
    card.style.padding = '28px 24px 20px';
    card.style.direction = 'rtl';
    card.style.textAlign = 'right';
    card.style.position = 'relative';
    card.style.overflow = 'hidden';

    const glow = document.createElement('div');
    glow.style.position = 'absolute';
    glow.style.top = '-60px';
    glow.style.left = '-50px';
    glow.style.width = '180px';
    glow.style.height = '180px';
    glow.style.background = 'radial-gradient(circle, rgba(79, 70, 229, 0.18), rgba(79, 70, 229, 0));';
    glow.style.pointerEvents = 'none';
    card.appendChild(glow);

    const badge = document.createElement('div');
    badge.style.width = '62px';
    badge.style.height = '62px';
    badge.style.borderRadius = '18px';
    badge.style.background = 'linear-gradient(135deg, #eef2ff, #e2e8f0)';
    badge.style.display = 'flex';
    badge.style.alignItems = 'center';
    badge.style.justifyContent = 'center';
    badge.style.boxShadow = 'inset 0 1px 0 rgba(255,255,255,0.9), 0 8px 18px rgba(99, 102, 241, 0.12)';
    badge.style.marginBottom = '18px';
    badge.style.position = 'relative';
    badge.style.zIndex = '1';
    badge.innerHTML = `
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#4338ca" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="3" y="11" width="18" height="11" rx="2"></rect>
        <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
      </svg>
    `;

    const title = document.createElement('h2');
    title.textContent = 'تسجيل الدخول مطلوب';
    title.style.margin = '0 0 10px';
    title.style.fontSize = '1.55rem';
    title.style.fontWeight = '800';
    title.style.color = '#0f172a';
    title.style.lineHeight = '1.3';
    title.style.position = 'relative';
    title.style.zIndex = '1';

    const description = document.createElement('p');
    description.textContent = 'هذه الصفحة محمية. سجل دخولك للوصول إلى المحتوى الكامل واستمرار رحلتك داخل المنصة.';
    description.style.margin = '0 0 22px';
    description.style.fontSize = '0.96rem';
    description.style.color = '#475569';
    description.style.lineHeight = '1.8';
    description.style.position = 'relative';
    description.style.zIndex = '1';

    const actions = document.createElement('div');
    actions.style.display = 'flex';
    actions.style.gap = '10px';
    actions.style.flexWrap = 'wrap';
    actions.style.position = 'relative';
    actions.style.zIndex = '1';

    const primaryButton = document.createElement('a');
    primaryButton.href = getLoginUrl();
    primaryButton.textContent = 'تسجيل الدخول';
    primaryButton.style.flex = '1';
    primaryButton.style.minWidth = '180px';
    primaryButton.style.padding = '12px 18px';
    primaryButton.style.borderRadius = '12px';
    primaryButton.style.background = 'linear-gradient(135deg, #4f46e5 0%, #4338ca 100%)';
    primaryButton.style.color = '#ffffff';
    primaryButton.style.textDecoration = 'none';
    primaryButton.style.fontWeight = '700';
    primaryButton.style.textAlign = 'center';
    primaryButton.style.boxShadow = '0 12px 22px rgba(79, 70, 229, 0.22)';
    primaryButton.style.transition = 'transform 0.2s ease, box-shadow 0.2s ease';
    primaryButton.onmouseover = () => {
        primaryButton.style.transform = 'translateY(-1px)';
        primaryButton.style.boxShadow = '0 16px 30px rgba(79, 70, 229, 0.28)';
    };
    primaryButton.onmouseout = () => {
        primaryButton.style.transform = 'translateY(0)';
        primaryButton.style.boxShadow = '0 12px 22px rgba(79, 70, 229, 0.22)';
    };

    const secondaryButton = document.createElement('a');
    secondaryButton.href = '/index.html';
    secondaryButton.textContent = 'العودة للرئيسية';
    secondaryButton.style.flex = '1';
    secondaryButton.style.minWidth = '120px';
    secondaryButton.style.padding = '12px 18px';
    secondaryButton.style.borderRadius = '12px';
    secondaryButton.style.background = '#f8fafc';
    secondaryButton.style.color = '#334155';
    secondaryButton.style.textDecoration = 'none';
    secondaryButton.style.fontWeight = '700';
    secondaryButton.style.textAlign = 'center';
    secondaryButton.style.border = '1px solid rgba(148, 163, 184, 0.45)';
    secondaryButton.style.transition = 'background 0.2s ease, border-color 0.2s ease';
    secondaryButton.onmouseover = () => {
        secondaryButton.style.background = '#eef2ff';
        secondaryButton.style.borderColor = 'rgba(99, 102, 241, 0.35)';
    };
    secondaryButton.onmouseout = () => {
        secondaryButton.style.background = '#f8fafc';
        secondaryButton.style.borderColor = 'rgba(148, 163, 184, 0.45)';
    };

    actions.appendChild(primaryButton);
    actions.appendChild(secondaryButton);

    card.appendChild(badge);
    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(actions);
    overlay.appendChild(card);

    return overlay;
}

function getLoginUrl() {
    const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    const loginPath = new URL('/login.html', window.location.origin).href;
    const redirectTarget = encodeURIComponent(currentUrl);
    sessionStorage.setItem('redirectAfterLogin', currentUrl);
    return `${loginPath}?redirect=${redirectTarget}`;
}

function lockPage() {
    if (document.getElementById('auth-guard-overlay')) return;
    const overlay = createOverlay();
    const loginLink = overlay.querySelector('a');
    if (loginLink) {
        loginLink.href = getLoginUrl();
    }

    document.body.appendChild(overlay);
    document.body.style.overflow = 'hidden';
}

async function getClientIp() {
    try {
        const response = await fetch('https://api.ipify.org?format=json');
        if (!response.ok) return null;
        const data = await response.json();
        return data.ip || null;
    } catch (error) {
        console.warn('Unable to fetch client IP:', error);
        return null;
    }
}

function initAuthGuard() {
    onAuthStateChanged(auth, (user) => {
        if (user) {
            const authUser = {
                uid: user.uid || '',
                email: user.email || '',
                displayName: user.displayName || '',
                photoURL: user.photoURL || ''
            };
            localStorage.setItem('authUser', JSON.stringify(authUser));
            if (window.refreshProfile) window.refreshProfile();
            return;
        }

        localStorage.removeItem('authUser');
        lockPage();
    }, (error) => {
        console.error('Firebase Auth error:', error);
        localStorage.removeItem('authUser');
        lockPage();
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAuthGuard);
} else {
    initAuthGuard();
}

if (window.refreshProfile) window.refreshProfile();
