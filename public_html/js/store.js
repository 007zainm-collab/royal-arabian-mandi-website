/**
 * Royal Arabian Mandi — Canonical Editable Content Store
 * Loads published data/site-content.json and overlays any local admin draft
 * saved in localStorage so changes preview instantly on Home, Menu, and PDF Studio.
 */

(function () {
  'use strict';

  const CONTENT_KEY = 'ram_site_content_v1';
  const PIN_KEY = 'ram_admin_pin_v1';
  const GH_KEY = 'ram_gh_config_v1';
  const DEFAULT_PIN = '1719';

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function hasDraft() {
    try {
      return Boolean(localStorage.getItem(CONTENT_KEY));
    } catch {
      return false;
    }
  }

  function getDraft() {
    try {
      const raw = localStorage.getItem(CONTENT_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function saveDraft(data) {
    const payload = clone(data);
    payload.updatedAt = new Date().toISOString();
    localStorage.setItem(CONTENT_KEY, JSON.stringify(payload));
    return payload;
  }

  function clearDraft() {
    try {
      localStorage.removeItem(CONTENT_KEY);
    } catch {
      /* ignore storage restrictions */
    }
  }

  function getAdminPin() {
    try {
      return localStorage.getItem(PIN_KEY) || DEFAULT_PIN;
    } catch {
      return DEFAULT_PIN;
    }
  }

  function setAdminPin(newPin) {
    localStorage.setItem(PIN_KEY, String(newPin).trim());
  }

  function getGhConfig() {
    try {
      const raw = localStorage.getItem(GH_KEY) || sessionStorage.getItem(GH_KEY);
      return raw ? JSON.parse(raw) : { owner: '007zainm-collab', repo: 'royal-arabian-mandi-website', token: '', remember: false };
    } catch {
      return { owner: '007zainm-collab', repo: 'royal-arabian-mandi-website', token: '', remember: false };
    }
  }

  function saveGhConfig(cfg) {
    const serialized = JSON.stringify(cfg);
    if (cfg.remember) {
      localStorage.setItem(GH_KEY, serialized);
      sessionStorage.removeItem(GH_KEY);
    } else {
      sessionStorage.setItem(GH_KEY, serialized);
      localStorage.removeItem(GH_KEY);
    }
  }

  function clearGhToken() {
    try {
      localStorage.removeItem(GH_KEY);
      sessionStorage.removeItem(GH_KEY);
    } catch { /* ignore */ }
  }

  function getFallbackContent() {
    if (window.RAM_FALLBACK_CONTENT) {
      return clone(window.RAM_FALLBACK_CONTENT);
    }
    return {
      version: 1,
      updatedAt: new Date().toISOString(),
      restaurant: {
        name: 'Royal Arabian Mandi',
        tagline: 'Authentic Arabian & Hyderabadi Cuisine',
        address: '57 Main Rd West, St Albans, Melbourne VIC 3021, Australia',
        phone: '0451 171 918',
        hours: 'Tue–Sun: 3:00 PM – 1:00 AM · Closed Mondays'
      },
      imageLibrary: [],
      heroSlides: [],
      reelItems: [],
      menu: window.RAM_MENU_DATA ? clone(window.RAM_MENU_DATA) : [],
      gallery: window.RAM_GALLERY_DATA ? clone(window.RAM_GALLERY_DATA) : []
    };
  }

  async function getPublishedContent() {
    try {
      const res = await fetch(`data/site-content.json?v=${Date.now()}`, { cache: 'no-store' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return await res.json();
    } catch {
      return getFallbackContent();
    }
  }

  async function loadContent({ ignoreDraft = false } = {}) {
    const published = await getPublishedContent();
    if (!ignoreDraft) {
      const draft = getDraft();
      if (draft && Array.isArray(draft.menu)) {
        return Object.assign({}, published, draft, { _isDraft: true });
      }
    }
    return Object.assign({}, published, { _isDraft: false });
  }

  function compressImageFile(file, maxW = 1280, quality = 0.82) {
    return new Promise((resolve, reject) => {
      if (!file || !file.type.startsWith('image/')) {
        return reject(new Error('Please select a valid image file (JPG, PNG, or WebP).'));
      }
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Could not read the selected image file.'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('Could not decode image.'));
        img.onload = () => {
          const scale = img.width > maxW ? maxW / img.width : 1;
          const w = Math.max(1, Math.round(img.width * scale));
          const h = Math.max(1, Math.round(img.height * scale));
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL('image/jpeg', quality));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function parsePriceNumber(priceStr) {
    const cleaned = String(priceStr || '').replace(/[^0-9.]/g, '');
    const num = parseFloat(cleaned);
    return Number.isFinite(num) ? num : NaN;
  }

  function formatAud(num) {
    return '$' + Math.max(0, num).toFixed(2);
  }

  window.RAMStore = {
    DEFAULT_PIN,
    CONTENT_KEY,
    hasDraft,
    getDraft,
    saveDraft,
    clearDraft,
    getAdminPin,
    setAdminPin,
    getGhConfig,
    saveGhConfig,
    clearGhToken,
    getPublishedContent,
    loadContent,
    compressImageFile,
    parsePriceNumber,
    formatAud
  };
})();
