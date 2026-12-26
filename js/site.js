/**
 * Royal Arabian Mandi — Shared Multi-Page Progressive Enhancement Script
 * Works seamlessly across Home, Menu, Feasts, Story, Contact, and FAQ pages.
 * All core content is statically rendered in HTML for 100% SEO, AEO & GEO crawlability.
 */

(function () {
  'use strict';

  const PHONE_DISPLAY = '0451 171 918';
  const PHONE_RAW = '0451171918';
  const ADDRESS_TEXT = '57 Main Rd West, St Albans, Melbourne VIC 3021, Australia';

  /* ── Toast Helper ── */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2800);
  }

  /* ── Sticky Header Shadow ── */
  const header = document.getElementById('siteHeader');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 24);
    }, { passive: true });
  }

  /* ── Mobile Navigation Drawer ── */
  const navToggle = document.getElementById('navToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerClose = document.getElementById('drawerClose');

  function openDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.classList.add('open');
    navToggle?.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.classList.remove('open');
    navToggle?.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  navToggle?.addEventListener('click', openDrawer);
  drawerClose?.addEventListener('click', closeDrawer);
  mobileDrawer?.querySelectorAll('a').forEach(a => a.addEventListener('click', closeDrawer));

  /* ── Live Melbourne Opening Status (Tue–Sun 3:00 PM – 1:00 AM, Mon Closed) ── */
  function updateLiveStatus() {
    const statusDot = document.getElementById('statusDot');
    const statusText = document.getElementById('statusText');
    const hoursList = document.getElementById('hoursList');

    try {
      const now = new Date();
      const parts = new Intl.DateTimeFormat('en-AU', {
        timeZone: 'Australia/Melbourne',
        weekday: 'short',
        hour: 'numeric',
        hour12: false
      }).formatToParts(now);

      const weekday = parts.find(p => p.type === 'weekday')?.value || '';
      const hour = parseInt(parts.find(p => p.type === 'hour')?.value || '0', 10);

      if (hoursList) {
        hoursList.querySelectorAll('li[data-day]').forEach(li => {
          const days = (li.getAttribute('data-day') || '').split(',');
          if (days.includes(weekday)) li.classList.add('today');
        });
      }

      const isLateNightCarryOver = hour < 1 && weekday !== 'Tue';
      const isRegularOpen = weekday !== 'Mon' && hour >= 15;
      const isOpen = isRegularOpen || isLateNightCarryOver;

      if (statusDot && statusText) {
        if (isOpen) {
          statusDot.classList.remove('closed');
          statusText.textContent = 'Open Now · Serving Until 1:00 AM · St Albans';
        } else if (weekday === 'Mon') {
          statusDot.classList.add('closed');
          statusText.textContent = 'Closed Mondays · Reopens Tue at 3:00 PM';
        } else {
          statusDot.classList.add('closed');
          statusText.textContent = 'Opens Today 3:00 PM – 1:00 AM · St Albans';
        }
      }
    } catch {
      /* Fallback static text already present in HTML */
    }
  }
  updateLiveStatus();

  /* ── Progressive Menu Filtering & Live Search (menu.html) ── */
  const menuSearch = document.getElementById('menuSearchInput');
  const menuClear = document.getElementById('menuSearchClear');
  const menuCount = document.getElementById('menuFilterCount');
  const catPills = document.querySelectorAll('.cat-pill[data-filter]');
  const menuSections = document.querySelectorAll('.menu-section-block[data-cat]');
  const menuCards = document.querySelectorAll('.menu-item-card');

  if (menuSections.length > 0) {
    let activeCat = 'all';

    function applyMenuFilter() {
      const q = (menuSearch?.value || '').trim().toLowerCase();
      if (menuClear) menuClear.classList.toggle('visible', q.length > 0);

      let visibleItems = 0;

      menuSections.forEach(sec => {
        const secCat = sec.getAttribute('data-cat');
        const catMatches = activeCat === 'all' || secCat === activeCat;
        const cards = sec.querySelectorAll('.menu-item-card');
        let secVisible = 0;

        cards.forEach(card => {
          const text = card.textContent.toLowerCase();
          const show = catMatches && (!q || text.includes(q));
          card.classList.toggle('is-hidden', !show);
          if (show) {
            secVisible++;
            visibleItems++;
          }
        });

        sec.classList.toggle('is-hidden', secVisible === 0);
      });

      if (menuCount) {
        menuCount.textContent = `Showing ${visibleItems} of ${menuCards.length} dishes`;
      }
    }

    catPills.forEach(pill => {
      pill.addEventListener('click', () => {
        activeCat = pill.getAttribute('data-filter') || 'all';
        catPills.forEach(p => p.classList.toggle('active', p === pill));
        applyMenuFilter();
      });
    });

    menuSearch?.addEventListener('input', () => {
      if ((menuSearch.value || '').trim().length > 0 && activeCat !== 'all') {
        activeCat = 'all';
        catPills.forEach(p => p.classList.toggle('active', p.getAttribute('data-filter') === 'all'));
      }
      applyMenuFilter();
    });
    menuClear?.addEventListener('click', () => {
      if (menuSearch) {
        menuSearch.value = '';
        menuSearch.focus();
      }
      applyMenuFilter();
    });

    // Support deep link category via URL hash (#mandi, #biryani, etc.)
    const hash = window.location.hash.replace('#', '');
    if (hash) {
      const matchingPill = document.querySelector(`.cat-pill[data-filter="${hash}"]`);
      if (matchingPill) {
        matchingPill.click();
      }
    }
  }

  /* ── Fullscreen Gallery Lightbox (about.html) ── */
  const galleryTiles = Array.from(document.querySelectorAll('.gallery-tile[data-src]'));
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightboxImg');
  const lbTitle = document.getElementById('lightboxTitle');
  const lbDesc = document.getElementById('lightboxDesc');
  const lbCount = document.getElementById('lightboxCounter');
  let lbIndex = 0;

  function renderLightbox() {
    const tile = galleryTiles[lbIndex];
    if (!tile || !lbImg) return;
    lbImg.src = tile.getAttribute('data-src') || '';
    lbImg.alt = tile.getAttribute('data-title') || '';
    if (lbTitle) lbTitle.textContent = tile.getAttribute('data-title') || '';
    if (lbDesc) lbDesc.textContent = tile.getAttribute('data-desc') || '';
    if (lbCount) lbCount.textContent = `${lbIndex + 1} / ${galleryTiles.length}`;
  }

  function openLightbox(idx) {
    if (!lightbox || galleryTiles.length === 0) return;
    lbIndex = (idx + galleryTiles.length) % galleryTiles.length;
    renderLightbox();
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  galleryTiles.forEach((tile, idx) => {
    tile.addEventListener('click', () => openLightbox(idx));
    tile.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(idx);
      }
    });
  });

  document.getElementById('lightboxClose')?.addEventListener('click', closeLightbox);
  document.getElementById('lightboxPrev')?.addEventListener('click', () => {
    lbIndex = (lbIndex - 1 + galleryTiles.length) % galleryTiles.length;
    renderLightbox();
  });
  document.getElementById('lightboxNext')?.addEventListener('click', () => {
    lbIndex = (lbIndex + 1) % galleryTiles.length;
    renderLightbox();
  });
  lightbox?.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeDrawer();
      closeLightbox();
    }
    if (lightbox?.classList.contains('open')) {
      if (e.key === 'ArrowLeft') {
        lbIndex = (lbIndex - 1 + galleryTiles.length) % galleryTiles.length;
        renderLightbox();
      }
      if (e.key === 'ArrowRight') {
        lbIndex = (lbIndex + 1) % galleryTiles.length;
        renderLightbox();
      }
    }
  });

  /* ── Booking / Pre-Order Form (contact.html) ── */
  const bookingForm = document.getElementById('bookingForm');
  const bookingDate = document.getElementById('bookingDate');
  const bookingConfirm = document.getElementById('bookingConfirmation');
  const bookingSummaryText = document.getElementById('bookingSummaryText');
  const bookingSmsLink = document.getElementById('bookingSmsLink');
  const bookingWaLink = document.getElementById('bookingWaLink');
  const bookingCopyBtn = document.getElementById('bookingCopyBtn');

  if (bookingDate) {
    const d = new Date();
    if (d.getDay() === 1) d.setDate(d.getDate() + 1);
    bookingDate.min = new Date().toISOString().split('T')[0];
    bookingDate.value = d.toISOString().split('T')[0];
  }

  // Pre-fill from query string (?platter=Royal+Sultan...)
  const params = new URLSearchParams(window.location.search);
  const prePlatter = params.get('platter');
  if (prePlatter) {
    const typeSel = document.getElementById('bookingType');
    const notesEl = document.getElementById('bookingNotes');
    if (typeSel) {
      typeSel.value = prePlatter.toLowerCase().includes('lamb')
        ? 'Whole / Half / Quarter Lamb Pre-Order'
        : 'Royal Feast Platter Pre-Order';
    }
    if (notesEl) {
      notesEl.value = `Pre-order inquiry for: ${prePlatter}`;
    }
  }

  let latestBookingText = '';

  bookingForm?.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('bookingName')?.value.trim() || 'Guest';
    const phone = document.getElementById('bookingPhone')?.value.trim() || '';
    const date = bookingDate?.value || '';
    const time = document.getElementById('bookingTime')?.value || '';
    const guests = document.getElementById('bookingGuests')?.value || '';
    const type = document.getElementById('bookingType')?.value || 'Table Reservation';
    const notes = document.getElementById('bookingNotes')?.value.trim() || '';

    if (date) {
      const day = new Date(date + 'T12:00:00').getDay();
      if (day === 1) {
        showToast('Royal Arabian Mandi is closed on Mondays. Please select Tue–Sun.');
        return;
      }
    }

    latestBookingText = [
      `Royal Arabian Mandi — ${type}`,
      `Name: ${name}`,
      phone ? `Phone: ${phone}` : '',
      `Date & Time: ${date} at ${time}`,
      `Party Size: ${guests}`,
      notes ? `Notes: ${notes}` : ''
    ].filter(Boolean).join('\n');

    if (bookingSummaryText) {
      bookingSummaryText.textContent = `${name} · ${guests} · ${date} at ${time} · ${type}${notes ? ' — ' + notes : ''}`;
    }
    if (bookingSmsLink) {
      bookingSmsLink.href = `sms:${PHONE_RAW}?&body=${encodeURIComponent(latestBookingText)}`;
    }
    if (bookingWaLink) {
      bookingWaLink.href = `https://wa.me/61451171918?text=${encodeURIComponent(latestBookingText)}`;
    }
    bookingConfirm?.classList.add('visible');
    showToast('Booking ready — send via WhatsApp, SMS, or call 0451 171 918!');
  });

  bookingCopyBtn?.addEventListener('click', async () => {
    if (!latestBookingText) return;
    try {
      await navigator.clipboard.writeText(latestBookingText);
      showToast('Booking details copied to clipboard');
    } catch {
      showToast(`Call ${PHONE_DISPLAY} to confirm`);
    }
  });

  document.getElementById('copyAddressBtn')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(ADDRESS_TEXT);
      showToast('Address copied to clipboard');
    } catch {
      showToast(ADDRESS_TEXT);
    }
  });

  /* ── Interactive Hero Image Carousel (index.html) ── */
  const heroCarousel = document.getElementById('heroCarousel');
  if (heroCarousel) {
    const slides = Array.from(heroCarousel.querySelectorAll('.hero-slide'));
    const dots = Array.from(heroCarousel.querySelectorAll('.hero-dot'));
    const prevBtn = document.getElementById('heroPrev');
    const nextBtn = document.getElementById('heroNext');
    const floatThumb = document.getElementById('heroFloatThumb');
    const floatTitle = document.getElementById('heroFloatTitle');
    const floatSub = document.getElementById('heroFloatSub');

    let currentIdx = 0;
    let timer = null;
    let touchStartX = 0;

    function goToSlide(idx) {
      currentIdx = (idx + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle('active', i === currentIdx));
      dots.forEach((d, i) => {
        d.classList.toggle('active', i === currentIdx);
        d.setAttribute('aria-selected', String(i === currentIdx));
      });
      const active = slides[currentIdx];
      if (active) {
        if (floatThumb && active.dataset.thumb) floatThumb.src = active.dataset.thumb;
        if (floatTitle && active.dataset.title) floatTitle.textContent = active.dataset.title;
        if (floatSub && active.dataset.sub) floatSub.textContent = active.dataset.sub;
      }
    }

    function startAutoPlay() {
      stopAutoPlay();
      timer = setInterval(() => goToSlide(currentIdx + 1), 4500);
    }

    function stopAutoPlay() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    prevBtn?.addEventListener('click', () => { goToSlide(currentIdx - 1); startAutoPlay(); });
    nextBtn?.addEventListener('click', () => { goToSlide(currentIdx + 1); startAutoPlay(); });
    dots.forEach((dot, i) => dot.addEventListener('click', () => { goToSlide(i); startAutoPlay(); }));

    heroCarousel.addEventListener('mouseenter', stopAutoPlay);
    heroCarousel.addEventListener('mouseleave', startAutoPlay);

    heroCarousel.addEventListener('touchstart', e => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    heroCarousel.addEventListener('touchend', e => {
      const dx = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(dx) > 40) {
        goToSlide(dx < 0 ? currentIdx + 1 : currentIdx - 1);
        startAutoPlay();
      }
    }, { passive: true });

    startAutoPlay();
  }

  /* ── Continuous Horizontal Image-Scrolling Carousel Controls (index.html) ── */
  const reelViewport = document.getElementById('reelViewport');
  const reelToggleBtn = document.getElementById('reelToggleBtn');
  const reelPrevBtn = document.getElementById('reelPrevBtn');
  const reelNextBtn = document.getElementById('reelNextBtn');
  const reelTrack = document.getElementById('reelTrack');

  if (reelViewport && reelTrack) {
    let manualPaused = false;
    let nudgeOffset = 0;

    reelToggleBtn?.addEventListener('click', () => {
      manualPaused = !manualPaused;
      reelViewport.classList.toggle('is-paused', manualPaused);
      reelToggleBtn.textContent = manualPaused ? 'Play' : 'Pause';
      reelToggleBtn.setAttribute('aria-pressed', String(manualPaused));
    });

    function nudgeReel(dir) {
      manualPaused = true;
      reelViewport.classList.add('is-paused');
      if (reelToggleBtn) {
        reelToggleBtn.textContent = 'Play';
        reelToggleBtn.setAttribute('aria-pressed', 'true');
      }
      reelTrack.style.animation = 'none';
      const maxShift = reelTrack.scrollWidth / 2;
      nudgeOffset = (nudgeOffset + dir * 340 + maxShift) % maxShift;
      reelTrack.style.transition = 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)';
      reelTrack.style.transform = `translateX(-${nudgeOffset}px)`;
    }

    reelPrevBtn?.addEventListener('click', () => nudgeReel(-1));
    reelNextBtn?.addEventListener('click', () => nudgeReel(1));
  }
})();
