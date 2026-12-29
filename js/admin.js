/**
 * Royal Arabian Mandi — Admin Studio Controller
 * Manages PIN gate, Menu & Pricing CRUD + Bulk Pricing, Home Carousel/Reel
 * Image Editor (Upload/Gallery/URL), Live A3/A4 PDF Menu Studio, JSON Export/Import,
 * and optional 1-click Live Publish to GitHub (main + gh-pages).
 */

(function () {
  'use strict';

  const BADGE_OPTIONS = [
    '', 'Signature', 'Popular', 'Pre-Order', 'Royal Classic',
    'Seasonal', 'House Favourite', 'Grand Banquet', 'Meat Lovers', 'Best Value', 'Heritage', 'For the Table'
  ];

  let content = null;
  let activeTab = 'menu';
  let activeCatId = null;
  let searchQuery = '';
  let isDirty = false;
  const pdfState = { size: 'a4', orientation: 'portrait', showDescriptions: true, showImages: false, showFeastHighlight: true };

  /* ── Helpers ── */
  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3000);
  }

  function markDirty() {
    isDirty = true;
    document.getElementById('unsavedBadge')?.classList.add('visible');
  }

  function clearDirty() {
    isDirty = false;
    document.getElementById('unsavedBadge')?.classList.remove('visible');
  }

  function saveLocal() {
    window.RAMStore.saveDraft(content);
    clearDirty();
    showToast('Saved locally — click "View Live Home" or "View Live Menu" to preview!');
  }

  /* ── PIN Gate ── */
  const pinOverlay = document.getElementById('pinOverlay');
  const pinForm = document.getElementById('pinForm');
  const pinInput = document.getElementById('pinInput');
  const pinError = document.getElementById('pinError');

  function unlock() {
    pinOverlay?.classList.add('hidden');
    sessionStorage.setItem('ram_admin_unlocked', '1');
    if (!content) bootContent();
  }

  function lock() {
    sessionStorage.removeItem('ram_admin_unlocked');
    if (pinInput) pinInput.value = '';
    if (pinError) pinError.textContent = '';
    pinOverlay?.classList.remove('hidden');
  }

  pinForm?.addEventListener('submit', e => {
    e.preventDefault();
    const entered = (pinInput?.value || '').trim();
    const expected = window.RAMStore.getAdminPin();
    if (entered === expected) {
      if (pinError) pinError.textContent = '';
      unlock();
    } else {
      if (pinError) pinError.textContent = 'Incorrect PIN. Please try again.';
    }
  });

  document.getElementById('lockBtn')?.addEventListener('click', lock);
  document.getElementById('saveAllBtn')?.addEventListener('click', saveLocal);

  /* ── Tab Switching ── */
  document.querySelectorAll('.admin-tab[data-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      activeTab = btn.dataset.tab;
      document.querySelectorAll('.admin-tab').forEach(b => b.classList.toggle('active', b === btn));
      document.querySelectorAll('.admin-panel').forEach(p => p.classList.toggle('active', p.id === `panel-${activeTab}`));
      if (activeTab === 'pdf') renderPdfTab();
      if (activeTab === 'home') renderHomeEditor();
    });
  });

  /* ── Boot Content ── */
  async function bootContent() {
    content = await window.RAMStore.loadContent();
    if (!activeCatId && content.menu && content.menu[0]) {
      activeCatId = content.menu[0].id;
    }
    if (content._isDraft) {
      document.getElementById('draftStateNote').textContent = 'Active local preview edits loaded from browser storage.';
    }
    renderMenuSidebar();
    renderMenuEditor();
    renderHomeEditor();
    renderPdfTab();
    loadGhForm();
  }

  /* =========================================================================
     TAB 1: MENU & PRICING EDITOR
     ========================================================================= */
  function renderMenuSidebar() {
    const sb = document.getElementById('categorySidebar');
    if (!sb || !content) return;
    sb.innerHTML = '<h3>Menu Categories</h3>' + content.menu.map(cat => {
      const count = (cat.groups || []).reduce((s, g) => s + (g.items || []).length, 0);
      return `
        <button type="button" class="cat-nav-btn ${cat.id === activeCatId ? 'active' : ''}" data-cat-id="${esc(cat.id)}">
          <span>${esc(cat.label)}</span>
          <span class="cat-nav-count">${count}</span>
        </button>
      `;
    }).join('');

    sb.querySelectorAll('.cat-nav-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        activeCatId = btn.dataset.catId;
        renderMenuSidebar();
        renderMenuEditor();
      });
    });
  }

  function renderMenuEditor() {
    const wrap = document.getElementById('menuEditorList');
    if (!wrap || !content) return;
    const cat = content.menu.find(c => c.id === activeCatId) || content.menu[0];
    if (!cat) return;

    const q = searchQuery.trim().toLowerCase();
    let html = `
      <div class="admin-card" style="background:var(--bg-page);">
        <div class="a-grid-2">
          <div class="a-field">
            <label>Category Title</label>
            <input type="text" data-cat-meta="label" value="${esc(cat.label)}">
          </div>
          <div class="a-field">
            <label>Banner Image Path</label>
            <select data-cat-meta="image">
              ${(content.imageLibrary || []).map(img => `<option value="${esc(img.path)}" ${cat.image === img.path ? 'selected' : ''}>${esc(img.label)}</option>`).join('')}
            </select>
          </div>
        </div>
        <div class="a-field" style="margin-top:0.65rem;">
          <label>Category Tagline</label>
          <input type="text" data-cat-meta="tagline" value="${esc(cat.tagline || '')}">
        </div>
      </div>
    `;

    (cat.groups || []).forEach((group, gIdx) => {
      html += `
        <div style="display:flex; align-items:center; justify-content:space-between; gap:0.75rem; margin:1.25rem 0 0.7rem;">
          <h3 style="font-family:var(--font-heading); font-size:0.82rem; letter-spacing:0.16em; text-transform:uppercase; color:var(--gold);">${esc(group.title)}</h3>
          <button type="button" class="mini-btn" data-add-item="${gIdx}">+ Add New Dish Here</button>
        </div>
      `;

      (group.items || []).forEach((item, iIdx) => {
        if (q) {
          const hay = `${item.name} ${item.desc || ''} ${item.badge || ''}`.toLowerCase();
          if (!hay.includes(q)) return;
        }
        html += `
          <div class="admin-card" data-g="${gIdx}" data-i="${iIdx}">
            <div class="admin-card-head">
              <span class="admin-card-title">${esc(item.name || 'Untitled Dish')}</span>
              <div class="mini-btn-row">
                <label style="font-size:0.76rem; display:inline-flex; align-items:center; gap:0.3rem; margin-right:0.4rem;">
                  <input type="checkbox" data-field="featured" ${item.featured ? 'checked' : ''}> Featured
                </label>
                <button type="button" class="mini-btn" data-move="-1" title="Move up">&uarr;</button>
                <button type="button" class="mini-btn" data-move="1" title="Move down">&darr;</button>
                <button type="button" class="mini-btn" data-dup="1">Duplicate</button>
                <button type="button" class="mini-btn mini-btn--danger" data-del="1">Delete</button>
              </div>
            </div>

            <div class="a-grid-2">
              <div class="a-field">
                <label>Dish Name</label>
                <input type="text" data-field="name" value="${esc(item.name)}">
              </div>
              <div class="a-field">
                <label>Badge</label>
                <select data-field="badge">
                  ${BADGE_OPTIONS.map(b => `<option value="${esc(b)}" ${(item.badge || '') === b ? 'selected' : ''}>${b || 'None'}</option>`).join('')}
                </select>
              </div>
            </div>

            <div class="a-field" style="margin-top:0.65rem;">
              <label>Description</label>
              <textarea rows="2" data-field="desc">${esc(item.desc || '')}</textarea>
            </div>

            <div class="price-tiers-box">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.5rem;">
                <label style="font-size:0.68rem; font-weight:700; letter-spacing:0.12em; text-transform:uppercase; color:var(--gold);">Pricing Tiers (AUD)</label>
                <button type="button" class="mini-btn" data-add-tier="1">+ Add Portion / Price</button>
              </div>
              ${(item.prices || []).map((p, pIdx) => `
                <div class="price-tier-row" data-p="${pIdx}">
                  <input type="text" data-pfield="label" value="${esc(p.label || '')}" placeholder="Portion label (optional, e.g. Single, Family)">
                  <input type="text" data-pfield="value" value="${esc(p.value || '')}" placeholder="$24.99">
                  <button type="button" class="mini-btn mini-btn--danger" data-del-tier="${pIdx}">&times;</button>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      });
    });

    wrap.innerHTML = html;

    // Bind category meta fields
    wrap.querySelectorAll('[data-cat-meta]').forEach(el => {
      el.addEventListener('change', () => {
        cat[el.dataset.catMeta] = el.value;
        markDirty();
        renderMenuSidebar();
      });
    });

    // Bind Add Dish
    wrap.querySelectorAll('[data-add-item]').forEach(btn => {
      btn.addEventListener('click', () => {
        const gIdx = parseInt(btn.dataset.addItem, 10);
        cat.groups[gIdx].items.unshift({
          name: 'New Signature Dish',
          desc: 'Freshly prepared with authentic Arabian spices.',
          badge: '',
          prices: [{ label: '', value: '$19.99' }]
        });
        markDirty();
        renderMenuSidebar();
        renderMenuEditor();
        showToast('New dish added at top of group.');
      });
    });

    // Bind Dish Card Inputs & Actions
    wrap.querySelectorAll('.admin-card[data-g]').forEach(card => {
      const gIdx = parseInt(card.dataset.g, 10);
      const iIdx = parseInt(card.dataset.i, 10);
      const items = cat.groups[gIdx].items;
      const item = items[iIdx];

      card.querySelectorAll('[data-field]').forEach(el => {
        const ev = el.type === 'checkbox' || el.tagName === 'SELECT' ? 'change' : 'input';
        el.addEventListener(ev, () => {
          const field = el.dataset.field;
          item[field] = el.type === 'checkbox' ? el.checked : el.value;
          if (field === 'name') {
            card.querySelector('.admin-card-title').textContent = el.value || 'Untitled Dish';
          }
          markDirty();
        });
      });

      card.querySelectorAll('.price-tier-row').forEach(row => {
        const pIdx = parseInt(row.dataset.p, 10);
        row.querySelectorAll('[data-pfield]').forEach(inp => {
          inp.addEventListener('input', () => {
            item.prices[pIdx][inp.dataset.pfield] = inp.value;
            markDirty();
          });
        });
      });

      card.querySelector('[data-add-tier]')?.addEventListener('click', () => {
        item.prices.push({ label: 'Family', value: '$0.00' });
        markDirty();
        renderMenuEditor();
      });

      card.querySelectorAll('[data-del-tier]').forEach(delBtn => {
        delBtn.addEventListener('click', () => {
          if (item.prices.length <= 1) {
            showToast('Each dish must have at least one price.');
            return;
          }
          item.prices.splice(parseInt(delBtn.dataset.delTier, 10), 1);
          markDirty();
          renderMenuEditor();
        });
      });

      card.querySelectorAll('[data-move]').forEach(mBtn => {
        mBtn.addEventListener('click', () => {
          const target = iIdx + parseInt(mBtn.dataset.move, 10);
          if (target < 0 || target >= items.length) return;
          const [moved] = items.splice(iIdx, 1);
          items.splice(target, 0, moved);
          markDirty();
          renderMenuEditor();
        });
      });

      card.querySelector('[data-dup]')?.addEventListener('click', () => {
        const copy = JSON.parse(JSON.stringify(item));
        copy.name = `${copy.name} (Copy)`;
        items.splice(iIdx + 1, 0, copy);
        markDirty();
        renderMenuSidebar();
        renderMenuEditor();
      });

      card.querySelector('[data-del]')?.addEventListener('click', () => {
        if (!confirm(`Delete "${item.name}" from ${cat.label}?`)) return;
        items.splice(iIdx, 1);
        markDirty();
        renderMenuSidebar();
        renderMenuEditor();
        showToast('Dish removed.');
      });
    });
  }

  document.getElementById('adminMenuSearch')?.addEventListener('input', e => {
    searchQuery = e.target.value || '';
    renderMenuEditor();
  });

  // Bulk price adjustment
  document.getElementById('applyBulkPriceBtn')?.addEventListener('click', () => {
    const scope = document.getElementById('bulkScope').value;
    const mode = document.getElementById('bulkMode').value;
    const amt = parseFloat(document.getElementById('bulkAmount').value);
    if (!Number.isFinite(amt) || amt === 0) {
      showToast('Enter a non-zero number (e.g. 5 for +5% or -1 for -$1.00).');
      return;
    }
    const targetCats = scope === 'all' ? content.menu : content.menu.filter(c => c.id === activeCatId);
    let updated = 0;
    targetCats.forEach(cat => {
      (cat.groups || []).forEach(g => {
        (g.items || []).forEach(item => {
          (item.prices || []).forEach(p => {
            const cur = window.RAMStore.parsePriceNumber(p.value);
            if (!Number.isFinite(cur)) return;
            const next = mode === 'pct' ? cur * (1 + amt / 100) : cur + amt;
            p.value = window.RAMStore.formatAud(Math.round(next * 100) / 100);
            updated++;
          });
        });
      });
    });
    markDirty();
    renderMenuEditor();
    showToast(`Adjusted ${updated} prices!`);
  });

  /* =========================================================================
     TAB 2: HOME SCREEN IMAGES, CAROUSEL SLIDES & SCROLLING REEL EDITOR
     ========================================================================= */
  function galleryOptions(selected) {
    return `<option value="">— Select from Library —</option>` +
      (content.imageLibrary || []).map(img => `<option value="${esc(img.path)}" ${selected === img.path ? 'selected' : ''}>${esc(img.label)}</option>`).join('');
  }

  function renderHomeEditor() {
    const heroWrap = document.getElementById('heroSlidesEditor');
    const reelWrap = document.getElementById('reelItemsEditor');
    if (!heroWrap || !reelWrap || !content) return;

    heroWrap.innerHTML = (content.heroSlides || []).map((s, idx) => `
      <div class="admin-card" data-slide-idx="${idx}">
        <div class="admin-card-head">
          <span class="admin-card-title">Hero Slide #${idx + 1}: ${esc(s.title)}</span>
          <div class="mini-btn-row">
            <button type="button" class="mini-btn" data-smove="-1">&uarr;</button>
            <button type="button" class="mini-btn" data-smove="1">&darr;</button>
            <button type="button" class="mini-btn mini-btn--danger" data-sdel="1">Delete</button>
          </div>
        </div>
        <div class="media-card">
          <div>
            <div class="media-preview-box">
              <img src="${esc(s.img)}" alt="${esc(s.title)}" id="slidePrevImg-${idx}">
            </div>
            <label class="upload-label-btn">
              Upload New Photo
              <input type="file" accept="image/*" hidden data-supload="${idx}">
            </label>
          </div>
          <div>
            <div class="a-grid-2">
              <div class="a-field">
                <label>Slide Title</label>
                <input type="text" data-sfield="title" value="${esc(s.title)}">
              </div>
              <div class="a-field">
                <label>Price / Tag</label>
                <input type="text" data-sfield="price" value="${esc(s.price)}">
              </div>
            </div>
            <div class="a-field" style="margin-top:0.65rem;">
              <label>Subtitle / Caption</label>
              <input type="text" data-sfield="sub" value="${esc(s.sub)}">
            </div>
            <div class="a-grid-2" style="margin-top:0.65rem;">
              <div class="a-field">
                <label>Choose From Site Library</label>
                <select data-spick="1">${galleryOptions(s.img)}</select>
              </div>
              <div class="a-field">
                <label>Link Destination</label>
                <input type="text" data-sfield="href" value="${esc(s.href || 'menu.html')}">
              </div>
            </div>
            <div class="a-field" style="margin-top:0.65rem;">
              <label>Image Path / URL (auto-filled on upload)</label>
              <input type="text" data-sfield="img" value="${esc(s.img.startsWith('data:') ? s.img.slice(0, 60) + '…' : s.img)}" ${s.img.startsWith('data:') ? 'readonly' : ''}>
            </div>
          </div>
        </div>
      </div>
    `).join('');

    heroWrap.querySelectorAll('.admin-card[data-slide-idx]').forEach(card => {
      const idx = parseInt(card.dataset.slideIdx, 10);
      const slide = content.heroSlides[idx];

      card.querySelectorAll('[data-sfield]').forEach(inp => {
        inp.addEventListener('input', () => {
          if (inp.readOnly) return;
          slide[inp.dataset.sfield] = inp.value;
          if (inp.dataset.sfield === 'img') {
            document.getElementById(`slidePrevImg-${idx}`).src = inp.value;
          }
          if (inp.dataset.sfield === 'title') {
            card.querySelector('.admin-card-title').textContent = `Hero Slide #${idx + 1}: ${inp.value}`;
          }
          markDirty();
        });
      });

      card.querySelector('[data-spick]')?.addEventListener('change', e => {
        if (!e.target.value) return;
        slide.img = e.target.value;
        markDirty();
        renderHomeEditor();
      });

      card.querySelector('[data-supload]')?.addEventListener('change', async e => {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
          showToast('Compressing & loading photo…');
          slide.img = await window.RAMStore.compressImageFile(file, 1280, 0.82);
          markDirty();
          renderHomeEditor();
          showToast('Photo uploaded! Click "Save Changes" to preview live.');
        } catch (err) {
          showToast(err.message);
        }
      });

      card.querySelectorAll('[data-smove]').forEach(btn => {
        btn.addEventListener('click', () => {
          const target = idx + parseInt(btn.dataset.smove, 10);
          if (target < 0 || target >= content.heroSlides.length) return;
          const [moved] = content.heroSlides.splice(idx, 1);
          content.heroSlides.splice(target, 0, moved);
          markDirty();
          renderHomeEditor();
        });
      });

      card.querySelector('[data-sdel]')?.addEventListener('click', () => {
        if (content.heroSlides.length <= 1) {
          showToast('Keep at least one hero slide.');
          return;
        }
        content.heroSlides.splice(idx, 1);
        markDirty();
        renderHomeEditor();
      });
    });

    // Reel Editor
    reelWrap.innerHTML = (content.reelItems || []).map((r, idx) => `
      <div class="admin-card" data-reel-idx="${idx}">
        <div class="admin-card-head">
          <span class="admin-card-title">Reel Card #${idx + 1}: ${esc(r.title)}</span>
          <div class="mini-btn-row">
            <button type="button" class="mini-btn" data-rmove="-1">&uarr;</button>
            <button type="button" class="mini-btn" data-rmove="1">&darr;</button>
            <button type="button" class="mini-btn mini-btn--danger" data-rdel="1">Delete</button>
          </div>
        </div>
        <div class="media-card">
          <div>
            <div class="media-preview-box">
              <img src="${esc(r.img)}" alt="${esc(r.title)}" id="reelPrevImg-${idx}">
            </div>
            <label class="upload-label-btn">
              Upload Photo
              <input type="file" accept="image/*" hidden data-rupload="${idx}">
            </label>
          </div>
          <div>
            <div class="a-grid-3">
              <div class="a-field">
                <label>Category</label>
                <input type="text" data-rfield="cat" value="${esc(r.cat)}">
              </div>
              <div class="a-field">
                <label>Title</label>
                <input type="text" data-rfield="title" value="${esc(r.title)}">
              </div>
              <div class="a-field">
                <label>Price Pill</label>
                <input type="text" data-rfield="price" value="${esc(r.price)}">
              </div>
            </div>
            <div class="a-grid-2" style="margin-top:0.65rem;">
              <div class="a-field">
                <label>Choose From Site Library</label>
                <select data-rpick="1">${galleryOptions(r.img)}</select>
              </div>
              <div class="a-field">
                <label>Link</label>
                <input type="text" data-rfield="href" value="${esc(r.href || 'menu.html')}">
              </div>
            </div>
          </div>
        </div>
      </div>
    `).join('');

    reelWrap.querySelectorAll('.admin-card[data-reel-idx]').forEach(card => {
      const idx = parseInt(card.dataset.reelIdx, 10);
      const item = content.reelItems[idx];

      card.querySelectorAll('[data-rfield]').forEach(inp => {
        inp.addEventListener('input', () => {
          item[inp.dataset.rfield] = inp.value;
          markDirty();
        });
      });

      card.querySelector('[data-rpick]')?.addEventListener('change', e => {
        if (!e.target.value) return;
        item.img = e.target.value;
        markDirty();
        renderHomeEditor();
      });

      card.querySelector('[data-rupload]')?.addEventListener('change', async e => {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
          item.img = await window.RAMStore.compressImageFile(file, 960, 0.8);
          markDirty();
          renderHomeEditor();
          showToast('Reel photo updated!');
        } catch (err) {
          showToast(err.message);
        }
      });

      card.querySelectorAll('[data-rmove]').forEach(btn => {
        btn.addEventListener('click', () => {
          const target = idx + parseInt(btn.dataset.rmove, 10);
          if (target < 0 || target >= content.reelItems.length) return;
          const [moved] = content.reelItems.splice(idx, 1);
          content.reelItems.splice(target, 0, moved);
          markDirty();
          renderHomeEditor();
        });
      });

      card.querySelector('[data-rdel]')?.addEventListener('click', () => {
        content.reelItems.splice(idx, 1);
        markDirty();
        renderHomeEditor();
      });
    });
  }

  document.getElementById('addHeroSlideBtn')?.addEventListener('click', () => {
    content.heroSlides.push({
      img: 'images/dish-desserts.jpg',
      title: 'Royal Sweet Finishes',
      sub: 'Mango Delight, Double Ka Meetha & Gajar ka Halwa',
      price: 'From $6.99',
      href: 'menu.html#desserts'
    });
    markDirty();
    renderHomeEditor();
  });

  document.getElementById('addReelItemBtn')?.addEventListener('click', () => {
    content.reelItems.push({
      img: 'images/dish-lamb-mandi.jpg',
      cat: 'Chef Special',
      title: 'New Dish Feature',
      price: '$24.99',
      href: 'menu.html'
    });
    markDirty();
    renderHomeEditor();
  });

  /* =========================================================================
     TAB 3: PDF MENU STUDIO (A3 / A4 · PORTRAIT / LANDSCAPE)
     ========================================================================= */
  function renderPdfTab() {
    const stage = document.getElementById('adminPdfPreview');
    const st = document.getElementById('adminPdfStatus');
    if (!stage || !content || !window.RAMPdfMenu) return;
    stage.innerHTML = window.RAMPdfMenu.renderPreviewHtml(content, pdfState);
    if (st) st.textContent = `Preview: ${window.RAMPdfMenu.getLayout(pdfState).label}`;
  }

  document.querySelectorAll('[data-pdf-size]').forEach(btn => {
    btn.addEventListener('click', () => {
      pdfState.size = btn.dataset.pdfSize;
      document.querySelectorAll('[data-pdf-size]').forEach(b => b.classList.toggle('active', b === btn));
      renderPdfTab();
    });
  });

  document.querySelectorAll('[data-pdf-orient]').forEach(btn => {
    btn.addEventListener('click', () => {
      pdfState.orientation = btn.dataset.pdfOrient;
      document.querySelectorAll('[data-pdf-orient]').forEach(b => b.classList.toggle('active', b === btn));
      renderPdfTab();
    });
  });

  document.getElementById('aPdfDesc')?.addEventListener('change', e => { pdfState.showDescriptions = e.target.checked; renderPdfTab(); });
  document.getElementById('aPdfImgs')?.addEventListener('change', e => { pdfState.showImages = e.target.checked; renderPdfTab(); });
  document.getElementById('aPdfFeast')?.addEventListener('change', e => { pdfState.showFeastHighlight = e.target.checked; renderPdfTab(); });

  document.getElementById('adminDownloadPdfBtn')?.addEventListener('click', async () => {
    const st = document.getElementById('adminPdfStatus');
    if (st) st.textContent = 'Generating PDF…';
    try {
      const res = await window.RAMPdfMenu.downloadVectorPdf(content, pdfState);
      if (st) st.textContent = res.fallback ? res.message : `Downloaded ${res.filename} (${res.pages} page${res.pages > 1 ? 's' : ''}).`;
    } catch (err) {
      if (st) st.textContent = 'PDF generation failed — try Print / Save Illustrated PDF.';
      console.error(err);
    }
  });

  document.getElementById('adminPrintPdfBtn')?.addEventListener('click', () => {
    window.RAMPdfMenu.printSheet(pdfState);
  });

  /* =========================================================================
     TAB 4: PUBLISH, EXPORT, IMPORT, GITHUB SYNC & PIN SETTINGS
     ========================================================================= */
  document.getElementById('exportJsonBtn')?.addEventListener('click', () => {
    const exportObj = Object.assign({}, content);
    delete exportObj._isDraft;
    exportObj.updatedAt = new Date().toISOString();
    const blob = new Blob([JSON.stringify(exportObj, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'site-content.json';
    a.click();
    URL.revokeObjectURL(a.href);
    showToast('Exported site-content.json');
  });

  document.getElementById('importJsonInput')?.addEventListener('change', e => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (!Array.isArray(parsed.menu)) throw new Error('Invalid site-content.json structure');
        content = parsed;
        markDirty();
        renderMenuSidebar();
        renderMenuEditor();
        renderHomeEditor();
        renderPdfTab();
        showToast('Imported JSON backup — click "Save Changes" to apply!');
      } catch (err) {
        showToast('Import failed: ' + err.message);
      }
    };
    reader.readAsText(file);
  });

  document.getElementById('resetDraftBtn')?.addEventListener('click', async () => {
    if (!confirm('Discard all unsaved local edits and reload published site data?')) return;
    window.RAMStore.clearDraft();
    content = await window.RAMStore.loadContent({ ignoreDraft: true });
    clearDirty();
    renderMenuSidebar();
    renderMenuEditor();
    renderHomeEditor();
    renderPdfTab();
    showToast('Reset to published site data.');
  });

  // Change PIN
  document.getElementById('changePinForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const np = (document.getElementById('newPinInput')?.value || '').trim();
    if (!/^\d{4,8}$/.test(np)) {
      showToast('PIN must be 4 to 8 digits.');
      return;
    }
    window.RAMStore.setAdminPin(np);
    document.getElementById('newPinInput').value = '';
    showToast('Admin PIN updated in this browser.');
  });

  // Optional 1-Click Publish Live to GitHub (main + gh-pages)
  function loadGhForm() {
    const cfg = window.RAMStore.getGhConfig();
    if (document.getElementById('ghOwner')) document.getElementById('ghOwner').value = cfg.owner || '007zainm-collab';
    if (document.getElementById('ghRepo')) document.getElementById('ghRepo').value = cfg.repo || 'royal-arabian-mandi-website';
    if (document.getElementById('ghToken')) document.getElementById('ghToken').value = cfg.token || '';
    if (document.getElementById('ghRemember')) document.getElementById('ghRemember').checked = Boolean(cfg.remember);
  }

  async function ghReq(token, path, method = 'GET', body = null) {
    const res = await fetch(`https://api.github.com/${path}`, {
      method,
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github+json',
        'Content-Type': 'application/json'
      },
      body: body ? JSON.stringify(body) : undefined
    });
    const text = await res.text();
    const json = text ? JSON.parse(text) : null;
    if (!res.ok) throw new Error(json?.message || `GitHub API HTTP ${res.status}`);
    return json;
  }

  document.getElementById('publishGithubBtn')?.addEventListener('click', async () => {
    const log = document.getElementById('ghPublishLog');
    const owner = (document.getElementById('ghOwner')?.value || '').trim();
    const repo = (document.getElementById('ghRepo')?.value || '').trim();
    const token = (document.getElementById('ghToken')?.value || '').trim();
    const remember = Boolean(document.getElementById('ghRemember')?.checked);

    if (!owner || !repo || !token) {
      showToast('Enter GitHub owner, repo, and Personal Access Token.');
      return;
    }

    window.RAMStore.saveGhConfig({ owner, repo, token, remember });
    log.classList.add('visible');
    log.textContent = 'Preparing updated content and any uploaded photos…';

    try {
      const payload = JSON.parse(JSON.stringify(content));
      delete payload._isDraft;
      payload.updatedAt = new Date().toISOString();

      // Upload any base64 custom images into real image files on GitHub
      const uploadedBlobs = [];
      let imgSeq = 0;
      async function hoistImage(obj, key) {
        const val = obj[key];
        if (typeof val === 'string' && val.startsWith('data:image/')) {
          imgSeq++;
          const base64 = val.split(',')[1];
          const filename = `custom-${Date.now()}-${imgSeq}.jpg`;
          log.textContent = `Uploading custom photo ${filename}…`;
          const blob = await ghReq(token, `repos/${owner}/${repo}/git/blobs`, 'POST', {
            content: base64,
            encoding: 'base64'
          });
          uploadedBlobs.push({ relPath: `images/${filename}`, sha: blob.sha });
          obj[key] = `images/${filename}`;
        }
      }

      for (const s of (payload.heroSlides || [])) await hoistImage(s, 'img');
      for (const r of (payload.reelItems || [])) await hoistImage(r, 'img');

      const jsonBytes = btoa(unescape(encodeURIComponent(JSON.stringify(payload, null, 2))));
      log.textContent = 'Uploading updated data/site-content.json…';
      const jsonBlob = await ghReq(token, `repos/${owner}/${repo}/git/blobs`, 'POST', {
        content: jsonBytes,
        encoding: 'base64'
      });

      // Push commit to both main (under public_html/) and gh-pages (at root /)
      for (const branchInfo of [
        { branch: 'main', prefix: 'public_html/' },
        { branch: 'gh-pages', prefix: '' }
      ]) {
        log.textContent = `Publishing to ${branchInfo.branch} branch…`;
        const ref = await ghReq(token, `repos/${owner}/${repo}/git/ref/heads/${branchInfo.branch}`);
        const headSha = ref.object.sha;
        const commit = await ghReq(token, `repos/${owner}/${repo}/git/commits/${headSha}`);
        const treeEntries = [
          { path: `${branchInfo.prefix}data/site-content.json`, mode: '100644', type: 'blob', sha: jsonBlob.sha },
          ...uploadedBlobs.map(b => ({ path: `${branchInfo.prefix}${b.relPath}`, mode: '100644', type: 'blob', sha: b.sha }))
        ];
        const newTree = await ghReq(token, `repos/${owner}/${repo}/git/trees`, 'POST', {
          base_tree: commit.tree.sha,
          tree: treeEntries
        });
        const newCommit = await ghReq(token, `repos/${owner}/${repo}/git/commits`, 'POST', {
          message: 'Admin Studio update: menu, pricing & home screen images',
          tree: newTree.sha,
          parents: [headSha]
        });
        await ghReq(token, `repos/${owner}/${repo}/git/refs/heads/${branchInfo.branch}`, 'PATCH', {
          sha: newCommit.sha
        });
      }

      content = payload;
      window.RAMStore.saveDraft(content);
      window.RAMStore.clearDraft();
      clearDirty();
      log.textContent = 'Published live to GitHub (main & gh-pages)! GitHub Pages will reflect updates in ~30–60 seconds.';
      showToast('Published live to GitHub!');
    } catch (err) {
      log.textContent = 'Publish error: ' + err.message;
      showToast('Publish failed — check token permissions (repo scope).');
    }
  });

  /* ── Auto-Unlock if Already Unlocked This Session ── */
  if (sessionStorage.getItem('ram_admin_unlocked') === '1') {
    unlock();
  }
})();
