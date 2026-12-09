(function () {
  const profileKeys = ['authUser', 'userData', 'user', 'currentUser'];
  const authStorageKeys = [...profileKeys, 'authToken', 'sessionUser', 'loggedInUser'];

  const firebaseConfig = {
    apiKey: "AIzaSyCiwkEOGzJwplGbdGd35oVk-54fMz0T838",
    authDomain: "poch-ntification.firebaseapp.com",
    databaseURL: "https://poch-ntification-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "poch-ntification",
    storageBucket: "poch-ntification.appspot.com",
    messagingSenderId: "169375707704",
    appId: "1:169375707704:web:cff7f29e9bbaf40ea72ccd",
    measurementId: "G-X3C2EDECME"
  };

  function clearLoginData() {
    authStorageKeys.forEach((key) => localStorage.removeItem(key));
  }

  async function signOutFirebase() {
    try {
      const { initializeApp, getApps, getApp } = await import('https://www.gstatic.com/firebasejs/12.12.1/firebase-app.js');
      const { getAuth, signOut } = await import('https://www.gstatic.com/firebasejs/12.12.1/firebase-auth.js');
      const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
      const auth = getAuth(app);
      await signOut(auth);
    } catch (error) {
      console.warn('Firebase logout failed or not available:', error);
    }
  }

  async function performLogout() {
    clearLoginData();
    await signOutFirebase();
    window.location.href = 'index.html';
  }

  function parseUserData() {
    for (const key of profileKeys) {
      const data = localStorage.getItem(key);
      if (!data) continue;
      try {
        const user = JSON.parse(data);
        if (user && user.email) return user;
      } catch {
        // ignore invalid JSON
      }
    }
    return null;
  }

  function getInitials(text) {
    if (!text) return '??';
    const words = text.trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) return '??';
    if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
    return (words[0][0] + words[1][0]).toUpperCase();
  }

  function injectStyles() {
    if (document.getElementById('userProfileWidgetStyles')) return;

    const style = document.createElement('style');
    style.id = 'userProfileWidgetStyles';
    style.textContent = `
      @keyframes badgeToCard {
        0% { opacity: 1; transform: scale(1); }
        100% { opacity: 0; transform: scale(0.85); }
      }
      @keyframes cardSlideIn {
        0% { opacity: 0; transform: translateY(12px) scale(0.95); }
        100% { opacity: 1; transform: translateY(0) scale(1); }
      }
      @keyframes cardSlideOut {
        0% { opacity: 1; transform: translateY(0) scale(1); }
        100% { opacity: 0; transform: translateY(8px) scale(0.95); }
      }
      @keyframes overlayFadeIn {
        0% { opacity: 0; }
        100% { opacity: 1; }
      }
      @keyframes overlayFadeOut {
        0% { opacity: 1; }
        100% { opacity: 0; }
      }

      .user-profile-dismiss-panel {
        position: fixed;
        left: 50%;
        bottom: 1.5rem;
        z-index: 99998;
        width: 140px;
        height: 52px;
        border-radius: 999px;
        background: rgba(15, 23, 42, 0.85);
        border: 1px solid rgba(255, 255, 255, 0.14);
        backdrop-filter: blur(12px);
        box-shadow: 0 12px 32px rgba(0, 0, 0, 0.35);
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
        transform: translateX(-50%) translateY(16px) scale(0.94);
        pointer-events: none;
        transition: opacity 0.22s ease, transform 0.22s ease, border-color 0.22s ease, background 0.22s ease, box-shadow 0.22s ease;
      }
      .user-profile-dismiss-panel.show {
        opacity: 1;
        transform: translateX(-50%) translateY(0) scale(1);
        pointer-events: auto;
      }
      .user-profile-dismiss-panel.is-hovered {
        background: rgba(185, 28, 28, 0.85);
        border-color: rgba(248, 113, 113, 0.7);
        box-shadow: 0 0 24px rgba(239, 68, 68, 0.45);
        transform: translateX(-50%) translateY(0) scale(1.06);
      }
      .user-profile-dismiss-btn {
        border: none;
        background: transparent;
        color: #f8fafc;
        font-size: 1.5rem;
        font-weight: 400;
        cursor: pointer;
        width: 100%;
        height: 100%;
        border-radius: inherit;
        display: flex;
        align-items: center;
        justify-content: center;
        line-height: 1;
        transition: transform 0.18s ease;
      }
      .user-profile-dismiss-btn:hover {
        transform: scale(1.12);
      }

      .user-profile-badge {
        position: fixed;
        top: 1rem;
        right: 1rem;
        z-index: 99999;
        display: flex;
        align-items: center;
        gap: 0.65rem;
        padding: 0.45rem 0.85rem 0.45rem 0.55rem;
        border-radius: 999px;
        background: rgba(15, 23, 42, 0.88);
        color: #f8fafc;
        font-family: inherit;
        font-size: 0.84rem;
        line-height: 1.25;
        backdrop-filter: blur(16px);
        box-shadow: 0 12px 30px rgba(0, 0, 0, 0.28);
        border: 1px solid rgba(255, 255, 255, 0.12);
        pointer-events: auto;
        max-width: 245px;
        overflow: hidden;
        transition: opacity 0.2s ease, transform 0.2s ease, background 0.2s ease, border-color 0.2s ease;
        touch-action: none;
        user-select: none;
      }
      [dir="rtl"] .user-profile-badge {
        right: auto;
        left: 1rem;
        padding: 0.45rem 0.55rem 0.45rem 0.85rem;
      }
      .user-profile-badge:hover {
        background: rgba(30, 41, 59, 0.95);
        border-color: rgba(96, 165, 250, 0.4);
        transform: translateY(-2px);
        box-shadow: 0 16px 36px rgba(0, 0, 0, 0.36);
      }
      .user-profile-badge.hide-badge {
        animation: badgeToCard 0.25s ease forwards;
        pointer-events: none;
      }

      .user-profile-avatar-wrap {
        position: relative;
        width: 36px;
        height: 36px;
        min-width: 36px;
        min-height: 36px;
        border-radius: 50%;
        overflow: hidden;
        background: linear-gradient(135deg, #2563eb, #3b82f6);
        display: flex;
        align-items: center;
        justify-content: center;
        border: 1.5px solid rgba(255, 255, 255, 0.16);
      }
      .user-profile-avatar {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: none;
      }
      .user-profile-initials {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 100%;
        height: 100%;
        color: #ffffff;
        font-weight: 700;
        font-size: 0.85rem;
        letter-spacing: 0.04em;
      }
      .user-profile-info {
        display: flex;
        flex-direction: column;
        justify-content: center;
        min-width: 0;
      }
      .user-profile-name,
      .user-profile-email {
        display: block;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .user-profile-name {
        font-weight: 700;
        color: #f8fafc;
        font-size: 0.84rem;
      }
      .user-profile-email {
        font-size: 0.74rem;
        color: #94a3b8;
      }

      .user-profile-card-overlay {
        position: fixed;
        inset: 0;
        padding: 16px;
        background: rgba(2, 6, 23, 0.72);
        display: none;
        justify-content: center;
        align-items: center;
        z-index: 100000;
        backdrop-filter: blur(8px);
      }
      .user-profile-card-overlay.show {
        display: flex;
        animation: overlayFadeIn 0.25s ease forwards;
      }
      .user-profile-card-overlay.hide {
        animation: overlayFadeOut 0.25s ease forwards;
      }

      .user-profile-card {
        background: #0f172a;
        border-radius: 24px;
        overflow: hidden;
        width: min(100%, 400px);
        text-align: center;
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
        border: 1px solid rgba(255, 255, 255, 0.1);
        color: #f8fafc;
        position: relative;
        animation: cardSlideIn 0.28s cubic-bezier(0.16, 1, 0.3, 1) forwards;
      }
      .user-profile-card-overlay.hide .user-profile-card {
        animation: cardSlideOut 0.22s ease forwards;
      }

      .card-close {
        position: absolute;
        top: 14px;
        right: 14px;
        z-index: 3;
        width: 34px;
        height: 34px;
        border-radius: 50%;
        border: 1px solid rgba(255, 255, 255, 0.18);
        background: rgba(15, 23, 42, 0.55);
        backdrop-filter: blur(8px);
        color: #e2e8f0;
        font-size: 1.3rem;
        line-height: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: background 0.2s ease, transform 0.2s ease, color 0.2s ease;
      }
      .card-close:hover {
        background: rgba(255, 255, 255, 0.16);
        color: #ffffff;
        transform: scale(1.06);
      }
      [dir="rtl"] .card-close {
        right: auto;
        left: 14px;
      }

      .card-header {
        position: relative;
        height: 92px;
        background: linear-gradient(135deg, #1d4ed8 0%, #1e293b 65%, #0f172a 100%);
      }
      .card-cover {
        position: absolute;
        inset: 0;
        background: radial-gradient(circle at top left, rgba(96, 165, 250, 0.28), transparent 65%);
      }
      .card-avatar-wrapper {
        position: absolute;
        left: 50%;
        bottom: -38px;
        transform: translateX(-50%);
        width: 78px;
        height: 78px;
        border-radius: 50%;
        background: #1e293b;
        border: 4px solid #0f172a;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 10px 24px rgba(0, 0, 0, 0.4);
      }
      .card-profile-avatar {
        width: 100%;
        height: 100%;
        border-radius: 50%;
        object-fit: cover;
        display: block;
      }
      .card-profile-initials {
        width: 100%;
        height: 100%;
        border-radius: 50%;
        background: linear-gradient(135deg, #2563eb, #3b82f6);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        color: #ffffff;
        font-weight: 700;
        font-size: 1.25rem;
        letter-spacing: 0.04em;
      }
      .status-indicator {
        position: absolute;
        right: 2px;
        bottom: 2px;
        width: 16px;
        height: 16px;
        border-radius: 50%;
        border: 3px solid #0f172a;
        background: #22c55e;
      }

      .card-body {
        padding: 48px 24px 16px;
      }
      .card-name {
        margin: 0;
        font-size: 1.25rem;
        font-weight: 700;
        color: #f8fafc;
      }
      .card-role {
        margin: 0.35rem 0 1.1rem;
        font-size: 0.88rem;
        color: #94a3b8;
        line-height: 1.4;
      }

      .card-email-badge {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.6rem;
        padding: 0.65rem 0.85rem;
        border-radius: 14px;
        background: rgba(30, 41, 59, 0.75);
        border: 1px solid rgba(255, 255, 255, 0.08);
      }
      .card-email-main {
        display: flex;
        align-items: center;
        gap: 0.6rem;
        min-width: 0;
      }
      .email-icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 28px;
        height: 28px;
        flex-shrink: 0;
        border-radius: 10px;
        background: rgba(59, 130, 246, 0.16);
        color: #60a5fa;
        font-size: 0.85rem;
      }
      .card-email-badge .card-email {
        margin: 0;
        font-size: 0.88rem;
        color: #e2e8f0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        direction: ltr;
      }
      .card-copy-btn {
        flex-shrink: 0;
        border: 1px solid rgba(255, 255, 255, 0.1);
        background: rgba(255, 255, 255, 0.05);
        color: #cbd5e1;
        border-radius: 8px;
        padding: 0.3rem 0.55rem;
        font-size: 0.75rem;
        font-family: inherit;
        cursor: pointer;
        transition: background 0.18s ease, color 0.18s ease;
      }
      .card-copy-btn:hover {
        background: rgba(59, 130, 246, 0.2);
        color: #ffffff;
      }

      .card-footer {
        padding: 8px 24px 24px;
      }
      .card-buttons {
        display: flex;
        gap: 0.75rem;
      }
      .card-btn {
        flex: 1;
        min-width: 0;
        padding: 0.75rem 0.9rem;
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 14px;
        background: #1e293b;
        color: #f8fafc;
        font-family: inherit;
        font-size: 0.9rem;
        font-weight: 600;
        cursor: pointer;
        text-decoration: none;
        transition: background 0.18s ease, transform 0.1s ease, border-color 0.18s ease;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 0.45rem;
      }
      .card-btn.settings {
        background: #2563eb;
        border-color: transparent;
        color: #ffffff;
      }
      .card-btn.settings:hover {
        background: #1d4ed8;
      }
      .card-btn.logout {
        background: rgba(239, 68, 68, 0.14);
        border-color: rgba(248, 113, 113, 0.22);
        color: #fca5a5;
      }
      .card-btn.logout:hover {
        background: rgba(239, 68, 68, 0.24);
        color: #fecaca;
      }
      .card-btn:active {
        transform: scale(0.98);
      }

      @media (max-width: 720px) {
        .user-profile-badge {
          top: 0.85rem;
          right: 0.85rem;
          left: auto;
          font-size: 0.78rem;
          padding: 0.4rem 0.75rem 0.4rem 0.45rem;
        }
        [dir="rtl"] .user-profile-badge {
          left: 0.85rem;
          right: auto;
          padding: 0.4rem 0.45rem 0.4rem 0.75rem;
        }
      }
      @media (max-width: 520px) {
        .user-profile-badge {
          max-width: 185px;
        }
        .user-profile-name { font-size: 0.78rem; }
        .user-profile-email { font-size: 0.7rem; }
        .card-buttons {
          flex-direction: column;
        }
      }
    `;

    document.head.appendChild(style);
  }

  function createProfileBadge() {
    injectStyles();

    const badge = document.createElement('div');
    badge.id = 'userProfileBadge';
    badge.className = 'user-profile-badge';
    badge.style.display = 'none';
    badge.style.cursor = 'pointer';
    badge.innerHTML = `
      <div class="user-profile-avatar-wrap">
        <img id="userProfileAvatar" class="user-profile-avatar" alt="Avatar" src="" loading="lazy" />
        <span id="userProfileInitials" class="user-profile-initials"></span>
      </div>
      <div class="user-profile-info">
        <span id="userProfileName" class="user-profile-name"></span>
        <span id="userProfileEmail" class="user-profile-email"></span>
      </div>
    `;

    const settingsPath = /\/(N-dex|NFC)\//.test(window.location.pathname) ? '../settings.html' : 'settings.html';
    const profileOverlay = document.createElement('div');
    profileOverlay.id = 'userProfileCardOverlay';
    profileOverlay.className = 'user-profile-card-overlay';
    profileOverlay.setAttribute('role', 'dialog');
    profileOverlay.setAttribute('aria-modal', 'true');
    profileOverlay.setAttribute('aria-labelledby', 'cardProfileName');
    profileOverlay.innerHTML = `
      <div class="user-profile-card" id="userProfileCard">
        <button class="card-close" id="cardClose" type="button" aria-label="إغلاق">&times;</button>

        <div class="card-header">
          <div class="card-cover"></div>
          <div class="card-avatar-wrapper">
            <img id="cardProfileAvatar" class="card-profile-avatar" alt="صورة المستخدم" src="" loading="lazy">
            <span id="cardProfileInitials" class="card-profile-initials" style="display: none;"></span>
            <span class="status-indicator online" title="نشط الآن"></span>
          </div>
        </div>

        <div class="card-body">
          <h3 class="card-name" id="cardProfileName">المستخدم</h3>
          <p class="card-role" id="cardProfileRole">المطور الرئيسي • Ndex</p>
          <div class="card-email-badge">
            <div class="card-email-main">
              <span class="email-icon" aria-hidden="true">✉</span>
              <span class="card-email" id="cardProfileEmail"></span>
            </div>
            <button type="button" class="card-copy-btn" id="cardCopyEmailBtn" aria-label="نسخ البريد الإلكتروني">نسخ</button>
          </div>
        </div>

        <div class="card-footer">
          <div class="card-buttons">
            <a class="card-btn settings" data-i18n="settingsLink" href="${settingsPath}">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
              الإعدادات
            </a>
            <button class="card-btn logout" id="logoutBtn" type="button">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
              تسجيل خروج
            </button>
          </div>
        </div>
      </div>
    `;

    const dismissPanel = document.createElement('div');
    dismissPanel.id = 'userProfileDismissPanel';
    dismissPanel.className = 'user-profile-dismiss-panel';
    dismissPanel.setAttribute('aria-hidden', 'true');
    dismissPanel.innerHTML = `
      <button type="button" class="user-profile-dismiss-btn" aria-label="إخفاء الأداة">×</button>
    `;

    document.body.appendChild(profileOverlay);
    document.body.appendChild(dismissPanel);

    function closeProfileCard() {
      profileOverlay.classList.remove('show');
      profileOverlay.classList.add('hide');
      badge.classList.remove('hide-badge');
      setTimeout(() => {
        profileOverlay.style.display = 'none';
        profileOverlay.classList.remove('hide');
      }, 250);
    }

    function openProfileCard() {
      badge.classList.add('hide-badge');
      profileOverlay.style.display = 'flex';
      profileOverlay.classList.add('show');
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && profileOverlay.classList.contains('show')) {
        closeProfileCard();
      }
    });

    profileOverlay.querySelector('#cardClose').addEventListener('click', closeProfileCard);

    profileOverlay.addEventListener('click', (e) => {
      if (e.target === profileOverlay) closeProfileCard();
    });

    profileOverlay.querySelector('#logoutBtn').addEventListener('click', async () => {
      await performLogout();
    });

    const copyEmailBtn = profileOverlay.querySelector('#cardCopyEmailBtn');
    copyEmailBtn.addEventListener('click', async () => {
      const emailText = document.getElementById('cardProfileEmail')?.textContent || '';
      if (!emailText) return;
      try {
        await navigator.clipboard.writeText(emailText);
        copyEmailBtn.textContent = 'تم النسخ';
        setTimeout(() => {
          copyEmailBtn.textContent = 'نسخ';
        }, 1600);
      } catch {
        // ignore clipboard permission errors
      }
    });

    const dismissButton = dismissPanel.querySelector('.user-profile-dismiss-btn');

    function showDismissPanel() {
      dismissPanel.classList.add('show');
      dismissPanel.setAttribute('aria-hidden', 'false');
    }

    function hideDismissPanel() {
      dismissPanel.classList.remove('show', 'is-hovered');
      dismissPanel.setAttribute('aria-hidden', 'true');
    }

    dismissButton.addEventListener('click', () => {
      badge.style.display = 'none';
      hideDismissPanel();
    });

    function isPointerNearDismissPanel(clientX, clientY) {
      const rect = dismissPanel.getBoundingClientRect();
      return clientX >= rect.left - 24
        && clientX <= rect.right + 24
        && clientY >= rect.top - 24
        && clientY <= rect.bottom + 24;
    }

    let dragStartX = 0;
    let dragStartY = 0;
    let badgeStartLeft = 0;
    let badgeStartTop = 0;
    let isDragging = false;
    let hasMoved = false;

    function clamp(value, min, max) {
      return Math.min(Math.max(value, min), max);
    }

    function onPointerMove(event) {
      if (!isDragging) return;
      const currentX = event.clientX;
      const currentY = event.clientY;
      const dx = currentX - dragStartX;
      const dy = currentY - dragStartY;

      if (Math.abs(dx) > 5 || Math.abs(dy) > 5) {
        hasMoved = true;
      }

      const newLeft = clamp(badgeStartLeft + dx, 10, window.innerWidth - badge.offsetWidth - 10);
      const newTop = clamp(badgeStartTop + dy, 10, window.innerHeight - badge.offsetHeight - 10);

      badge.style.left = `${newLeft}px`;
      badge.style.top = `${newTop}px`;
      badge.style.right = 'auto';
      badge.style.bottom = 'auto';

      const hideThreshold = window.innerHeight * 0.55;
      if (newTop > hideThreshold) {
        showDismissPanel();
        const isNear = isPointerNearDismissPanel(currentX, currentY);
        dismissPanel.classList.toggle('is-hovered', isNear);
        badge.style.opacity = isNear ? '0.65' : '0.85';
      } else {
        badge.style.opacity = '1';
        hideDismissPanel();
      }
    }

    function onPointerUp(event) {
      if (!isDragging) return;
      isDragging = false;

      if (badge.hasPointerCapture(event.pointerId)) {
        badge.releasePointerCapture(event.pointerId);
      }

      document.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerup', onPointerUp);

      const currentTop = parseFloat(badge.style.top) || 0;
      if (hasMoved && currentTop > window.innerHeight * 0.55 && isPointerNearDismissPanel(event.clientX, event.clientY)) {
        badge.style.display = 'none';
      }

      badge.style.opacity = '1';
      hideDismissPanel();

      if (!hasMoved) {
        openProfileCard();
      }
    }

    function onPointerDown(event) {
      if (event.target.closest('.card-close') || event.target.closest('#logoutBtn')) return;
      isDragging = true;
      hasMoved = false;

      dragStartX = event.clientX;
      dragStartY = event.clientY;
      const rect = badge.getBoundingClientRect();
      badgeStartLeft = rect.left;
      badgeStartTop = rect.top;

      badge.setPointerCapture(event.pointerId);
      document.addEventListener('pointermove', onPointerMove);
      document.addEventListener('pointerup', onPointerUp);
    }

    badge.addEventListener('pointerdown', onPointerDown);

    return badge;
  }

  function updateProfileBadge() {
    if (window.location.pathname.includes('profile.html')) {
      const existingBadge = document.getElementById('userProfileBadge');
      if (existingBadge) existingBadge.style.display = 'none';
      return;
    }

    let badge = document.getElementById('userProfileBadge');
    if (!badge) {
      badge = createProfileBadge();
      document.body.appendChild(badge);
    }

    const user = parseUserData();
    const avatar = document.getElementById('userProfileAvatar');
    const initials = document.getElementById('userProfileInitials');
    const nameEl = document.getElementById('userProfileName');
    const emailEl = document.getElementById('userProfileEmail');

    const cardAvatar = document.getElementById('cardProfileAvatar');
    const cardInitials = document.getElementById('cardProfileInitials');
    const cardEmail = document.getElementById('cardProfileEmail');
    const cardName = document.getElementById('cardProfileName');
    const cardRole = document.getElementById('cardProfileRole');

    if (!user || !user.email) {
      badge.style.display = 'none';
      return;
    }

    badge.style.display = 'flex';
    const displayName = user.displayName || user.name || user.username || user.email;
    nameEl.textContent = displayName;
    emailEl.textContent = user.email;
    cardName.textContent = displayName;
    cardEmail.textContent = user.email;
    if (cardRole) {
      cardRole.textContent = user.role || 'المطور الرئيسي • Ndex';
    }
    badge.title = displayName;

    if (user.photoURL) {
      avatar.src = user.photoURL;
      avatar.style.display = 'block';
      initials.style.display = 'none';

      cardAvatar.src = user.photoURL;
      cardAvatar.style.display = 'block';
      cardInitials.style.display = 'none';
    } else {
      avatar.style.display = 'none';
      initials.style.display = 'flex';
      initials.textContent = getInitials(displayName);

      cardAvatar.style.display = 'none';
      cardInitials.style.display = 'flex';
      cardInitials.textContent = getInitials(displayName);
    }
  }

  function initProfileWidget() {
    updateProfileBadge();
  }

  window.refreshProfile = initProfileWidget;
  window.addEventListener('storage', initProfileWidget);
  document.addEventListener('DOMContentLoaded', initProfileWidget);
  initProfileWidget();
})();