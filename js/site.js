/**
 * Royal Arabian Mandi — Shared Multi-Page Progressive Enhancement Script
 * Works seamlessly across Home (Option B), Menu, Feasts, Story, Contact, FAQ & Print Menu.
 * Hydrates live updates from data/site-content.json or local admin drafts via RAMStore.
 */

(function () {
  'use strict';

  const PHONE_DISPLAY = '0451 171 918';
  const PHONE_RAW = '0451171918';
  const ADDRESS_TEXT = '57 Main Rd West, St Albans, Melbourne VIC 3021, Australia';

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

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

  /* ── Local Admin Draft Banner ── */
  function showDraftBanner() {
    if (document.querySelector('.draft-banner')) return;
    const bar = document.createElement('div');
    bar.className = 'draft-banner';
    bar.innerHTML = `
      <span>Previewing local Admin Studio edits (not yet published to GitHub).</span>
      <a href="admin.html">Open Admin Studio</a>
      <button type="button" id="resetDraftBannerBtn">Reset Preview</button>
    `;
    document.body.prepend(bar);
    bar.querySelector('#resetDraftBannerBtn')?.addEventListener('click', () => {
      window.RAMStore?.clearDraft();
      window.location.reload();
    });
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
    } catch { /* fallback static text */ }
  }
  updateLiveStatus();

  /* ── Option B Thumbnail Hero Carousel Binder ── */
  let optBTimer = null;
  function bindOptBCarousel() {
    const wrap = document.getElementById('optBCarousel');
    if (!wrap) return;
    const slides = Array.from(wrap.querySelectorAll('.optB-slide'));
    const thumbs = Array.from(wrap.querySelectorAll('.optB-thumb'));
    const tEl = document.getElementById('optBTitle');
    const sEl = document.getElementById('optBSub');
    const pEl = document.getElementById('optBPrice');
    if (slides.length === 0) return;

    let idx = 0;
    let touchStartX = 0;

    function show(n) {
      idx = (n + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle('active', i === idx));
      thumbs.forEach((th, i) => {
        th.classList.toggle('active', i === idx);
        th.setAttribute('aria-selected', String(i === idx));
      });
      const active = slides[idx];
      if (active) {
        if (tEl) tEl.textContent = active.dataset.title || '';
        if (sEl) sEl.textContent = active.dataset.sub || '';
        if (pEl) pEl.textContent = active.dataset.price || '';
      }
    }

    function start() {
      clearInterval(optBTimer);
      optBTimer = setInterval(() => show(idx + 1), 4500);
    }

    const prevBtn = document.getElementById('optBPrev');
    const nextBtn = document.getElementById('optBNext');
    if (prevBtn) prevBtn.onclick = () => { show(idx - 1); start(); };
    if (nextBtn) nextBtn.onclick = () => { show(idx + 1); start(); };
    thumbs.forEach((th, i) => {
      th.onclick = () => { show(i); start(); };
    });

    wrap.onmouseenter = () => clearInterval(optBTimer);
    wrap.onmouseleave = start;
    wrap.ontouchstart = e => { touchStartX = e.changedTouches[0].screenX; };
    wrap.ontouchend = e => {
      const dx = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(dx) > 40) {
        show(dx < 0 ? idx + 1 : idx - 1);
        start();
      }
    };

    show(0);
    start();
  }
  bindOptBCarousel();

  /* ── Continuous Horizontal Image-Scrolling Carousel Controls ── */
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
      const maxShift = reelTrack.scrollWidth / 2 || 1;
      nudgeOffset = (nudgeOffset + dir * 340 + maxShift) % maxShift;
      reelTrack.style.transition = 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)';
      reelTrack.style.transform = `translateX(-${nudgeOffset}px)`;
    }

    reelPrevBtn?.addEventListener('click', () => nudgeReel(-1));
    reelNextBtn?.addEventListener('click', () => nudgeReel(1));
  }

  /* ── Progressive Menu Filtering & Live Search (menu.html) ── */
  let activeMenuCat = 'all';

  function bindMenuFilters() {
    const menuSearch = document.getElementById('menuSearchInput');
    const menuClear = document.getElementById('menuSearchClear');
    const menuCount = document.getElementById('menuFilterCount');
    const catPills = document.querySelectorAll('.cat-pill[data-filter]');
    const menuSections = document.querySelectorAll('.menu-section-block[data-cat]');
    const menuCards = document.querySelectorAll('.menu-item-card');
    if (menuSections.length === 0) return;

    function applyMenuFilter() {
      const q = (menuSearch?.value || '').trim().toLowerCase();
      if (menuClear) menuClear.classList.toggle('visible', q.length > 0);
      let visibleItems = 0;

      menuSections.forEach(sec => {
        const secCat = sec.getAttribute('data-cat');
        const catMatches = activeMenuCat === 'all' || secCat === activeMenuCat;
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
      pill.onclick = () => {
        activeMenuCat = pill.getAttribute('data-filter') || 'all';
        catPills.forEach(p => p.classList.toggle('active', p === pill));
        applyMenuFilter();
      };
    });

    if (menuSearch) {
      menuSearch.oninput = () => {
        if ((menuSearch.value || '').trim().length > 0 && activeMenuCat !== 'all') {
          activeMenuCat = 'all';
          catPills.forEach(p => p.classList.toggle('active', p.getAttribute('data-filter') === 'all'));
        }
        applyMenuFilter();
      };
    }

    if (menuClear) {
      menuClear.onclick = () => {
        if (menuSearch) {
          menuSearch.value = '';
          menuSearch.focus();
        }
        applyMenuFilter();
      };
    }

    const hash = window.location.hash.replace('#', '');
    if (hash) {
      const matchingPill = document.querySelector(`.cat-pill[data-filter="${hash}"]`);
      if (matchingPill) matchingPill.click();
      else applyMenuFilter();
    } else {
      applyMenuFilter();
    }
  }
  bindMenuFilters();

  /* ── Dynamic Hydration from RAMStore (site-content.json / Admin Draft) ── */
  function renderMenuFromStore(menuData) {
    const root = document.getElementById('menuSectionsRoot');
    const pillsWrap = document.getElementById('menuCatPills');
    if (!root || !Array.isArray(menuData) || menuData.length === 0) return;

    const totalDishes = menuData.reduce(
      (sum, c) => sum + (c.groups || []).reduce((gs, g) => gs + (g.items || []).length, 0),
      0
    );

    if (pillsWrap) {
      pillsWrap.innerHTML =
        `<button type="button" class="cat-pill ${activeMenuCat === 'all' ? 'active' : ''}" data-filter="all">All Dishes (${totalDishes})</button>` +
        menuData.map(cat => {
          const count = (cat.groups || []).reduce((s, g) => s + (g.items || []).length, 0);
          return `<button type="button" class="cat-pill ${activeMenuCat === cat.id ? 'active' : ''}" data-filter="${esc(cat.id)}">${esc(cat.shortLabel || cat.label)} (${count})</button>`;
        }).join('');
    }

    root.innerHTML = menuData.map(cat => `
      <section class="menu-section-block" id="${esc(cat.id)}" data-cat="${esc(cat.id)}">
        <div class="menu-cat-banner">
          <div class="menu-cat-banner-body">
            <h2>${esc(cat.label)}</h2>
            <p>${esc(cat.tagline || '')}</p>
            ${cat.note ? `<span class="menu-cat-note">${esc(cat.note)}</span>` : ''}
          </div>
          <div class="menu-cat-banner-img">
            <img src="${esc(cat.image || 'images/dish-lamb-mandi.jpg')}" alt="${esc(cat.imageAlt || cat.label)}" loading="lazy">
          </div>
        </div>
        ${(cat.groups || []).map(group => `
          <h3 class="menu-subgroup-title">${esc(group.title)}</h3>
          <div class="menu-items-grid">
            ${(group.items || []).map(item => `
              <article class="menu-item-card ${item.featured ? 'featured' : ''}">
                <div>
                  <h3>
                    ${esc(item.name)}
                    ${item.badge ? `<span class="dish-badge ${item.badge === 'Signature' || item.badge === 'Popular' ? 'dish-badge--gold' : ''}">${esc(item.badge)}</span>` : ''}
                  </h3>
                  ${item.desc ? `<p class="menu-item-desc">${esc(item.desc)}</p>` : ''}
                </div>
                <div class="price-chips">
                  ${(item.prices || []).map(p => `
                    <span class="price-chip">
                      ${p.label ? `<small>${esc(p.label)}</small>` : ''}
                      <strong>${esc(p.value)}</strong>
                    </span>
                  `).join('')}
                </div>
              </article>
            `).join('')}
          </div>
        `).join('')}
      </section>
    `).join('');

    bindMenuFilters();
  }

  function hydrateHomeFromStore(content) {
    const slidesWrap = document.getElementById('optBSlides');
    const thumbsWrap = document.getElementById('optBThumbs');
    if (slidesWrap && thumbsWrap && Array.isArray(content.heroSlides) && content.heroSlides.length > 0) {
      slidesWrap.innerHTML = content.heroSlides.map((s, i) => `
        <div class="optB-slide ${i === 0 ? 'active' : ''}" data-title="${esc(s.title)}" data-sub="${esc(s.sub)}" data-price="${esc(s.price)}" data-href="${esc(s.href || 'menu.html')}">
          <img src="${esc(s.img)}" alt="${esc(s.title)}">
        </div>
      `).join('');
      thumbsWrap.style.gridTemplateColumns = `repeat(${Math.min(content.heroSlides.length, 6)}, 1fr)`;
      thumbsWrap.innerHTML = content.heroSlides.map((s, i) => `
        <button type="button" class="optB-thumb ${i === 0 ? 'active' : ''}" role="tab" aria-selected="${i === 0}" aria-label="Show ${esc(s.title)}">
          <img src="${esc(s.img)}" alt="${esc(s.title)}">
        </button>
      `).join('');
      bindOptBCarousel();
    }

    const reelEl = document.getElementById('reelTrack');
    if (reelEl && Array.isArray(content.reelItems) && content.reelItems.length > 0) {
      const doubled = content.reelItems.concat(content.reelItems);
      reelEl.innerHTML = doubled.map(item => `
        <a href="${esc(item.href || 'menu.html')}" class="reel-card">
          <div class="reel-card-media"><img src="${esc(item.img)}" alt="${esc(item.title)}" loading="lazy"></div>
          <div class="reel-card-body">
            <div>
              <span class="reel-card-cat">${esc(item.cat || '')}</span>
              <span class="reel-card-title">${esc(item.title)}</span>
            </div>
            <span class="reel-card-price">${esc(item.price || '')}</span>
          </div>
        </a>
      `).join('');
    }
  }

  if (window.RAMStore) {
    window.RAMStore.loadContent().then(content => {
      if (content._isDraft) {
        showDraftBanner();
      }
      if (document.getElementById('optBCarousel')) {
        hydrateHomeFromStore(content);
      }
      if (document.getElementById('menuSectionsRoot')) {
        renderMenuFromStore(content.menu);
      }
    }).catch(() => { /* keep static HTML intact */ });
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

  // Pre-fill from query string (?platter=...&guests=...&time=...)
  const params = new URLSearchParams(window.location.search);
  const prePlatter = params.get('platter');
  const preGuests = params.get('guests');
  const preTime = params.get('time');

  if (preGuests) {
    const guestsSel = document.getElementById('bookingGuests');
    if (guestsSel) {
      const opt = Array.from(guestsSel.options).find(o => o.value === preGuests || o.text.includes(preGuests));
      if (opt) guestsSel.value = opt.value;
    }
  }
  if (preTime) {
    const timeSel = document.getElementById('bookingTime');
    if (timeSel) {
      const opt = Array.from(timeSel.options).find(o => o.value === preTime || o.text.includes(preTime));
      if (opt) timeSel.value = opt.value;
    }
  }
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
})();
