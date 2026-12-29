/**
 * Royal Arabian Mandi — Printable & Vector PDF Menu Engine
 * Supports A3 & A4 in both Portrait and Landscape orientations.
 * Powers both public menu-print.html and Admin Studio's PDF tab.
 */

(function () {
  'use strict';

  const LAYOUTS = {
    'a4-portrait':  { size: 'a4', orientation: 'portrait',  cols: 2, wMm: 210, hMm: 297, label: 'A4 Portrait (210 × 297 mm · 2 cols)' },
    'a4-landscape': { size: 'a4', orientation: 'landscape', cols: 3, wMm: 297, hMm: 210, label: 'A4 Landscape (297 × 210 mm · 3 cols)' },
    'a3-portrait':  { size: 'a3', orientation: 'portrait',  cols: 3, wMm: 297, hMm: 420, label: 'A3 Portrait (297 × 420 mm · 3 cols)' },
    'a3-landscape': { size: 'a3', orientation: 'landscape', cols: 4, wMm: 420, hMm: 297, label: 'A3 Landscape (420 × 297 mm · 4 cols)' }
  };

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getLayout(opts) {
    const key = `${(opts.size || 'a4').toLowerCase()}-${(opts.orientation || 'portrait').toLowerCase()}`;
    return LAYOUTS[key] || LAYOUTS['a4-portrait'];
  }

  /* ── HTML Live Preview Renderer (also used for rich Print / Save-as-PDF) ── */
  function renderPreviewHtml(content, opts = {}) {
    const layout = getLayout(opts);
    const showDesc = opts.showDescriptions !== false;
    const showImages = Boolean(opts.showImages);
    const showFeast = opts.showFeastHighlight !== false;
    const rest = content.restaurant || {};
    const menu = Array.isArray(content.menu) ? content.menu : [];

    const aspectStyle = `aspect-ratio: ${layout.wMm} / ${layout.hMm};`;

    const sectionsHtml = menu.map(cat => {
      const bannerImg = showImages && cat.image
        ? `<img src="${esc(cat.image)}" alt="${esc(cat.label)}" class="pdf-cat-thumb">`
        : '';

      const groupsHtml = (cat.groups || []).map(g => `
        ${g.title && (cat.groups.length > 1) ? `<div class="pdf-group-title">${esc(g.title)}</div>` : ''}
        <div class="pdf-items">
          ${(g.items || []).map(item => `
            <div class="pdf-item ${item.featured ? 'pdf-item--featured' : ''}">
              <div class="pdf-item-head">
                <span class="pdf-item-name">${esc(item.name)}${item.badge ? ` <em>(${esc(item.badge)})</em>` : ''}</span>
                <span class="pdf-item-prices">
                  ${(item.prices || []).map(p => p.label ? `<span><small>${esc(p.label)}</small> ${esc(p.value)}</span>` : `<span>${esc(p.value)}</span>`).join('')}
                </span>
              </div>
              ${showDesc && item.desc ? `<div class="pdf-item-desc">${esc(item.desc)}</div>` : ''}
            </div>
          `).join('')}
        </div>
      `).join('');

      return `
        <div class="pdf-cat">
          <div class="pdf-cat-head">
            ${bannerImg}
            <div>
              <h3>${esc(cat.label)}</h3>
              ${cat.note ? `<small>${esc(cat.note)}</small>` : ''}
            </div>
          </div>
          ${groupsHtml}
        </div>
      `;
    }).join('');

    const feastBanner = showFeast ? `
      <div class="pdf-feast-note">
        <strong>Ceremonial Pre-Orders &amp; Group Catering:</strong>
        Whole Lamb Mandi (24–28 ppl) $559.99 · Half (12–14 ppl) $299.99 · Quarter (5–7 ppl) $159.99 · Royal Arabian Banquet (20–25 ppl) $459.99.
        Call <strong>${esc(rest.phone || '0451 171 918')}</strong> at least 24 hrs in advance.
      </div>
    ` : '';

    return `
      <div class="pdf-sheet pdf-sheet--${layout.size} pdf-sheet--${layout.orientation}" style="--pdf-cols:${layout.cols}; ${aspectStyle}">
        <div class="pdf-sheet-inner">
          <header class="pdf-header">
            <img src="images/logo-seal.png" alt="Royal Arabian Mandi Crest" class="pdf-logo">
            <div class="pdf-header-text">
              <div class="pdf-kicker">${esc(rest.tagline || 'Authentic Arabian & Hyderabadi Cuisine')} · 100% Halal</div>
              <h2>${esc(rest.name || 'Royal Arabian Mandi')}</h2>
              <div class="pdf-contact-line">
                <span>${esc(rest.address || '57 Main Rd West, St Albans VIC 3021')}</span>
                <span>·</span>
                <span>Tel: <strong>${esc(rest.phone || '0451 171 918')}</strong></span>
                <span>·</span>
                <span>${esc(rest.hours || 'Tue–Sun: 3:00 PM – 1:00 AM · Closed Mon')}</span>
              </div>
            </div>
            <div class="pdf-size-stamp">${layout.size.toUpperCase()}<br>${layout.orientation}</div>
          </header>

          <div class="pdf-columns">
            ${sectionsHtml}
          </div>

          ${feastBanner}

          <footer class="pdf-footer">
            <span>All prices in AUD (incl. GST). Menu &amp; seasonal items subject to availability.</span>
            <span>Follow @royalarabianmandi · ${esc(rest.phone || '0451 171 918')}</span>
          </footer>
        </div>
      </div>
    `;
  }

  /* ── Native Print / Save as Illustrated PDF ── */
  function printSheet(opts = {}) {
    const layout = getLayout(opts);
    let styleEl = document.getElementById('ramDynamicPageRule');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'ramDynamicPageRule';
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = `@media print { @page { size: ${layout.size.toUpperCase()} ${layout.orientation}; margin: 7mm; } }`;
    window.print();
  }

  /* ── Helper: Load logo as DataURL for jsPDF ── */
  function loadImageAsDataUrl(src) {
    return new Promise(resolve => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          canvas.width = img.naturalWidth || 256;
          canvas.height = img.naturalHeight || 256;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0);
          resolve(canvas.toDataURL('image/png'));
        } catch {
          resolve(null);
        }
      };
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  /* ── Direct Vector PDF Download via jsPDF ── */
  async function downloadVectorPdf(content, opts = {}) {
    if (!window.jspdf || !window.jspdf.jsPDF) {
      printSheet(opts);
      return { fallback: true, message: 'Opened Print / Save-as-PDF dialog (PDF library unavailable offline).' };
    }

    const layout = getLayout(opts);
    const showDesc = opts.showDescriptions !== false;
    const showFeast = opts.showFeastHighlight !== false;
    const rest = content.restaurant || {};
    const menu = Array.isArray(content.menu) ? content.menu : [];

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({
      orientation: layout.orientation,
      unit: 'mm',
      format: layout.size,
      compress: true
    });

    const pageW = doc.internal.pageSize.getWidth();
    const pageH = doc.internal.pageSize.getHeight();
    const isA3 = layout.size === 'a3';
    const margin = isA3 ? 12 : 9;
    const gutter = isA3 ? 7 : 5.5;
    const headerH = isA3 ? 30 : 25;
    const footerH = isA3 ? 11 : 9;
    const cols = layout.cols;
    const usableW = pageW - margin * 2;
    const colW = (usableW - gutter * (cols - 1)) / cols;
    const contentTop = margin + headerH + (isA3 ? 5 : 4);
    const contentBottom = pageH - margin - footerH - (showFeast ? 10 : 0);

    const logoDataUrl = await loadImageAsDataUrl('images/logo-seal.png');

    function drawPageChrome(pageNum) {
      // Warm alabaster background
      doc.setFillColor(250, 247, 241);
      doc.rect(0, 0, pageW, pageH, 'F');

      // Decorative double gold outer border
      doc.setDrawColor(154, 112, 32);
      doc.setLineWidth(0.55);
      doc.rect(margin - 3, margin - 3, pageW - (margin - 3) * 2, pageH - (margin - 3) * 2);
      doc.setDrawColor(200, 168, 92);
      doc.setLineWidth(0.2);
      doc.rect(margin - 1.5, margin - 1.5, pageW - (margin - 1.5) * 2, pageH - (margin - 1.5) * 2);

      // Header warm band
      doc.setFillColor(243, 236, 224);
      doc.rect(margin, margin, usableW, headerH, 'F');
      doc.setDrawColor(154, 112, 32);
      doc.setLineWidth(0.6);
      doc.line(margin, margin + headerH, margin + usableW, margin + headerH);

      let textX = margin + 4;
      if (logoDataUrl) {
        const lSize = isA3 ? 22 : 18;
        doc.addImage(logoDataUrl, 'PNG', margin + 4, margin + (headerH - lSize) / 2, lSize, lSize);
        textX = margin + lSize + 9;
      }

      doc.setTextColor(154, 112, 32);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(isA3 ? 8.5 : 7);
      doc.text((rest.tagline || 'AUTHENTIC ARABIAN & HYDERABADI CUISINE').toUpperCase() + '  •  100% HALAL', textX, margin + (isA3 ? 9 : 7.5));

      doc.setTextColor(27, 20, 14);
      doc.setFont('times', 'bold');
      doc.setFontSize(isA3 ? 24 : 18.5);
      doc.text(rest.name || 'Royal Arabian Mandi', textX, margin + (isA3 ? 19 : 15));

      doc.setTextColor(74, 63, 53);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(isA3 ? 9 : 7.4);
      doc.text(
        `${rest.address || '57 Main Rd West, St Albans VIC 3021'}   |   Tel: ${rest.phone || '0451 171 918'}   |   ${rest.hours || 'Tue–Sun 3 PM–1 AM'}`,
        textX,
        margin + (isA3 ? 25.5 : 21)
      );

      if (pageNum > 1) {
        doc.setTextColor(154, 112, 32);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8);
        doc.text(`Page ${pageNum}`, margin + usableW - 4, margin + 8, { align: 'right' });
      }

      // Feast pre-order callout above footer
      if (showFeast) {
        const barY = pageH - margin - footerH - 8;
        doc.setFillColor(248, 239, 224);
        doc.setDrawColor(185, 139, 47);
        doc.setLineWidth(0.25);
        doc.rect(margin, barY, usableW, 6.8, 'FD');
        doc.setTextColor(27, 20, 14);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(isA3 ? 7.8 : 6.4);
        doc.text(
          `Ceremonial Lamb Pre-Orders: Quarter (5–7 ppl) $159.99  •  Half (12–14 ppl) $299.99  •  Full (24–28 ppl) $559.99  •  Call ${rest.phone || '0451 171 918'}`,
          pageW / 2,
          barY + 4.4,
          { align: 'center' }
        );
      }

      // Footer line
      doc.setDrawColor(210, 190, 145);
      doc.setLineWidth(0.25);
      doc.line(margin, pageH - margin - footerH + 1, margin + usableW, pageH - margin - footerH + 1);
      doc.setTextColor(112, 98, 84);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(isA3 ? 7.5 : 6.4);
      doc.text('All prices in AUD. Menu & seasonal dishes subject to availability.', margin, pageH - margin - 2.5);
      doc.text(`@royalarabianmandi  •  ${rest.phone || '0451 171 918'}  •  Page ${pageNum}`, margin + usableW, pageH - margin - 2.5, { align: 'right' });
    }

    let pageNum = 1;
    let col = 0;
    let y = contentTop;
    drawPageChrome(pageNum);

    function colX() {
      return margin + col * (colW + gutter);
    }

    function advanceColumn(neededH) {
      if (y + neededH <= contentBottom) return;
      col++;
      if (col >= cols) {
        doc.addPage(layout.size, layout.orientation);
        pageNum++;
        col = 0;
        drawPageChrome(pageNum);
      }
      y = contentTop;
    }

    const nameSize = isA3 ? 9.2 : 7.6;
    const descSize = isA3 ? 7.6 : 6.3;
    const priceSize = isA3 ? 8.6 : 7.2;
    const catSize = isA3 ? 12 : 9.6;

    menu.forEach(cat => {
      advanceColumn(18);
      const x = colX();

      // Category Gold Header Bar
      doc.setFillColor(154, 112, 32);
      doc.rect(x, y, colW, isA3 ? 7.5 : 6.2, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFont('times', 'bold');
      doc.setFontSize(catSize);
      doc.text(String(cat.label || '').toUpperCase(), x + 2.5, y + (isA3 ? 5.2 : 4.3));
      y += (isA3 ? 9 : 7.5);

      if (cat.note) {
        doc.setTextColor(112, 98, 84);
        doc.setFont('helvetica', 'italic');
        doc.setFontSize(isA3 ? 7 : 5.9);
        const noteLines = doc.splitTextToSize(cat.note, colW - 2);
        doc.text(noteLines, x + 1, y + 1.5);
        y += noteLines.length * (isA3 ? 3.2 : 2.6) + 1.5;
      }

      (cat.groups || []).forEach(group => {
        if (group.title && (cat.groups.length > 1)) {
          advanceColumn(8);
          doc.setTextColor(124, 31, 31);
          doc.setFont('helvetica', 'bold');
          doc.setFontSize(isA3 ? 7.8 : 6.4);
          doc.text(String(group.title).toUpperCase(), colX() + 1, y + 2.4);
          doc.setDrawColor(185, 139, 47);
          doc.setLineWidth(0.2);
          doc.line(colX() + 1, y + 3.4, colX() + colW - 1, y + 3.4);
          y += isA3 ? 5.8 : 4.8;
        }

        (group.items || []).forEach(item => {
          const priceText = (item.prices || [])
            .map(p => (p.label ? `${p.label} ${p.value}` : p.value))
            .join('  /  ');

          doc.setFont('helvetica', 'bold');
          doc.setFontSize(nameSize);
          const nameLines = doc.splitTextToSize(
            item.name + (item.badge ? ` [${item.badge}]` : ''),
            colW - 2
          );

          doc.setFont('helvetica', 'normal');
          doc.setFontSize(descSize);
          const descLines = (showDesc && item.desc) ? doc.splitTextToSize(item.desc, colW - 2) : [];

          doc.setFont('helvetica', 'bold');
          doc.setFontSize(priceSize);
          const priceLines = doc.splitTextToSize(priceText, colW - 2);

          const itemH =
            nameLines.length * (isA3 ? 3.8 : 3.2) +
            descLines.length * (isA3 ? 3.1 : 2.55) +
            priceLines.length * (isA3 ? 3.6 : 3.0) +
            (isA3 ? 3.8 : 2.9);

          advanceColumn(itemH);
          const cx = colX();

          if (item.featured) {
            doc.setFillColor(246, 238, 224);
            doc.rect(cx, y - 0.8, colW, itemH - 0.8, 'F');
          }

          doc.setTextColor(27, 20, 14);
          doc.setFont('helvetica', 'bold');
          doc.setFontSize(nameSize);
          doc.text(nameLines, cx + 1, y + (isA3 ? 2.6 : 2.2));
          y += nameLines.length * (isA3 ? 3.8 : 3.2);

          if (descLines.length > 0) {
            doc.setTextColor(88, 76, 65);
            doc.setFont('helvetica', 'normal');
            doc.setFontSize(descSize);
            doc.text(descLines, cx + 1, y + (isA3 ? 1.8 : 1.5));
            y += descLines.length * (isA3 ? 3.1 : 2.55);
          }

          doc.setTextColor(154, 112, 32);
          doc.setFont('helvetica', 'bold');
          doc.setFontSize(priceSize);
          doc.text(priceLines, cx + 1, y + (isA3 ? 2.0 : 1.6));
          y += priceLines.length * (isA3 ? 3.6 : 3.0);

          // Hairline separator
          doc.setDrawColor(228, 217, 196);
          doc.setLineWidth(0.15);
          doc.line(cx + 1, y + 0.6, cx + colW - 1, y + 0.6);
          y += isA3 ? 3.4 : 2.6;
        });
      });

      y += isA3 ? 4.5 : 3.5;
    });

    const filename = `Royal-Arabian-Mandi-Menu-${layout.size.toUpperCase()}-${layout.orientation}.pdf`;
    doc.save(filename);
    return { fallback: false, filename, pages: pageNum };
  }

  window.RAMPdfMenu = {
    LAYOUTS,
    getLayout,
    renderPreviewHtml,
    printSheet,
    downloadVectorPdf
  };
})();
