# Royal Arabian Mandi — Website

Light-theme, multi-page static restaurant website for **Royal Arabian Mandi**, designed for fast hosting (cPanel / static web hosts / GitHub Pages) with full **SEO, AEO, and GEO** optimization.

## Restaurant Details
- **Location:** 57 Main Rd West, St Albans, Melbourne VIC 3021, Australia
- **Phone / Reservations / Pre-Orders:** 0451 171 918 (`+61 451 171 918`)
- **Opening Hours:** Tuesday – Sunday, 3:00 PM – 1:00 AM (Closed Mondays)

## Repository Structure
- `Logo.png` — Original brand emblem source asset
- `public_html/` — Production-ready static website root (zero build step required)
  - `index.html` — Home page with dual image carousels, live Melbourne status, signatures & FAQs
  - `menu.html` — Complete 51-dish menu (static crawlable HTML + live search & category filter pills)
  - `feasts-catering.html` — Royal Feast Mandi Platters (3–25 guests) & Whole/Half/Quarter Lamb pre-orders
  - `about.html` — Heritage narrative, tandoor craft & 10-photo editorial bento gallery with lightbox
  - `contact.html` — Direct concierge (`0451 171 918`), WhatsApp/SMS booking builder, directions & Google Map
  - `faq.html` — Dining FAQ & *Arabian Mandi vs. Hyderabadi Dum Biryani* comparison guide
  - `css/styles.css` — Sunlit Alabaster & Royal Gold light design system
  - `js/site.js` — Progressive enhancement script (carousels, menu filter, lightbox, booking helper, live status)
  - `js/menu-data.js` — Structured menu and gallery dataset
  - `images/` — Optimized watermark-free culinary & interior imagery, transparent logo, circular seal & favicons
  - `robots.txt`, `sitemap.xml`, `llms.txt`, `site.webmanifest` — Technical SEO, AEO, and AI/GEO discovery files

## Deployment
1. **cPanel / Standard Hosting:** Upload the contents of `public_html/` directly into your server's `public_html` folder.
2. **GitHub Pages:** Enable Pages in repository Settings (source branch `main`) or publish the `public_html/` directory via Cloudflare Pages / Netlify / Vercel with no build command.
