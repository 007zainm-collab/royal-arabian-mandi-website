# Royal Arabian Mandi — Website

Light-theme, multi-page static restaurant website for **Royal Arabian Mandi**, designed for fast hosting (cPanel / static web hosts / GitHub Pages) with full **SEO, AEO, and GEO** optimization.

## Live Website & 3 Homepage Redesign Options (GitHub Pages)
- **Live Website (Current Baseline):** https://007zainm-collab.github.io/royal-arabian-mandi-website/
- **Interactive 3-Option Comparison Viewer:** https://007zainm-collab.github.io/royal-arabian-mandi-website/options/compare.html
  - **Option A (Widescreen Carousel + Action Dock):** https://007zainm-collab.github.io/royal-arabian-mandi-website/options/option-a.html
  - **Option B (Split Hero + Quick-Book Bar):** https://007zainm-collab.github.io/royal-arabian-mandi-website/options/option-b.html
  - **Option C (Bento Hero + Filmstrip):** https://007zainm-collab.github.io/royal-arabian-mandi-website/options/option-c.html

## Restaurant Details
- **Location:** 57 Main Rd West, St Albans, Melbourne VIC 3021, Australia
- **Phone / Reservations / Pre-Orders:** 0451 171 918 (`+61 451 171 918`)
- **Opening Hours:** Tuesday – Sunday, 3:00 PM – 1:00 AM (Closed Mondays)

## Repository Structure
- `Logo.png` — Original brand emblem source asset
- `public_html/` — Production-ready static website root (zero build step required)
  - `index.html`, `menu.html`, `feasts-catering.html`, `about.html`, `contact.html`, `faq.html`
  - `options/` — Interactive comparison viewer (`compare.html`) and 3 homepage directions (`option-a.html`, `option-b.html`, `option-c.html`)
  - `css/styles.css`, `js/site.js`, `js/menu-data.js`
  - `images/` — Optimized culinary & interior imagery, transparent logo, circular seal & favicons
  - `robots.txt`, `sitemap.xml`, `llms.txt`, `site.webmanifest` — Technical SEO, AEO, and AI/GEO files

## Deployment
- **GitHub Pages:** Published automatically from the `gh-pages` branch (root mapped from `public_html/`).
- **cPanel / Standard Hosting:** Upload the contents of `public_html/` directly into your server's `public_html` folder.
