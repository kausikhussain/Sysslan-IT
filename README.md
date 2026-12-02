# LINTEL — Architectural Everyday Objects (Frontend Storefront Demo)

**Sysslan IT Solutions Web Development Internship Project — E-Commerce Website**

LINTEL is a fictional editorial e-commerce demonstration built progressively across all five official internship levels using semantic **HTML5**, custom **CSS** (`tokens.css` + `styles.css`), and modular **vanilla JavaScript** (ES modules, zero build tools, zero frameworks, zero third-party UI kits).

> **Demonstration Disclaimer:** LINTEL is a fictional demo brand. Add-to-Cart and bag review are UI-only (`localStorage` demo persistence); the contact and newsletter forms validate strictly on the client side and do not transmit or store messages. Contact fields in `js/config.js` use clearly marked placeholders (`hello@example.com`, `Address: placeholder`).

---

## Core Technologies

- **HTML5:** Semantic landmarks (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`), skip link, `aria-live` status announcements, explicit `width`/`height` image dimensions, responsive `srcset`/`sizes`.
- **CSS3:** Custom design tokens (`css/tokens.css`), 12-column editorial Grid + Flexbox, fluid `clamp()` typography, tabular numerals (`tabular-nums`), CSS Grid-row accordions, `prefers-reduced-motion` support, and WCAG 2.1 AA+ contrast ratios.
- **Vanilla JavaScript (ES Modules):** Modular state, DOM factories (`document.createElement`), event delegation, `IntersectionObserver` active nav & scroll reveals, focus-trapped accessible drawers (`inert`), and custom form validation.

---

## Level-Wise Completion & Snapshots

Each progressive milestone has a self-contained runnable snapshot under `submissions/`:

| Level | Snapshot Folder | Milestone Focus |
|---|---|---|
| Level 1 — Structure | [`submissions/level-01-structure/`](submissions/level-01-structure/index.html) | Semantic HTML5 skeleton, `<title>`, `<h1>`, `<nav>` (`Home`, `Products`, `Contact`), 1 sample product |
| Level 2 — Styling | [`submissions/level-02-styling/`](submissions/level-02-styling/index.html) | Warm ivory/stone/ink palette, editorial serif + sans typography, styled nav/footer, consistent 4:5 cards |
| Level 3 — Product Display | [`submissions/level-03-product-display/`](submissions/level-03-product-display/index.html) | 12 data-driven products across Electronics, Clothing, Accessories via single `createProductCard()` template |
| Level 4 — Interactivity | [`submissions/level-04-interactivity/`](submissions/level-04-interactivity/index.html) | Add-to-Cart state & 1.6s revert, live bag count, `View details` / `Hide details` accordion, contact form validation |
| Level 5 — Final Website | [`submissions/level-05-final-website/`](submissions/level-05-final-website/index.html) & repo root `/` | Multi-chapter tonal system (`Obsidian`, `Ivory`, `Deep Forest`, `Honed Stone`, `Deep Burgundy`), hero switcher, New Arrivals rail, Collector's signature tabs, campaign pavilion dossier, catalogue search/sort, dark cart drawer, responsive 360–1920px QA, `404.html` |

---

## Features Implemented

1. **Scroll-Aware Dark Header, Progress Hairline & Full-Screen Mobile Menu** — Active chapter tracking (`IntersectionObserver`), live bag counter, keyboard focus-trapped mobile drawer.
2. **Full-Bleed Chiaroscuro Hero & 3-Plate Switcher (`#home`)** — Sub-1s curtain lift, desktop 3D pointer perspective stage, interactive `01 Audio` / `02 Atelier` / `03 Plinth` switcher, and 4-column edition ledger.
3. **Editorial Chapters & Interactive Stage (`#about`, `#collections`, `#new-arrivals`, `#signatures`, `#campaign`)** — Double-exposed material collage, Deep Forest asymmetric triptych (mobile horizontal peek carousel), New Arrivals horizontal runway rail, Burgundy Collector's Stage `tablist`, and architectural pavilion with interactive Raw Material Dossier.
4. **Searchable & Filterable 12-Piece Catalogue (`#products`)** — Single `createProductCard()` template with category chips, keyword search, price/name sort, empty-results state, hover dual-image/spec reveal, Add-to-Cart feedback, and smooth `aria-expanded` specification panels.
5. **Luxury Obsidian Slide-Over Cart Drawer (UI-Only)** — Thumbnails, formatted unit/subtotal prices (`Intl.NumberFormat`), quantity steppers, remove/clear actions, empty state, and `"Review bag (demo)"` disclosure.
6. **Client-Side Inquiry Bureau & Demo Dispatch (`#contact`, `#updates`)** — Inline `aria-describedby` validation, live character count helper, first-error focusing, confirmation card with reset, and transparent demo disclaimers.

---

## How to Run Locally

Because the site uses native ES modules (`<script type="module">`), serve the directory over a local HTTP server rather than opening via `file://`:

```powershell
# Using Python 3 (built in on Windows/macOS/Linux)
python -m http.server 4173 --bind 127.0.0.1
# Then visit http://127.0.0.1:4173/
```

Or open the repository in VS Code and start **Live Server** on `index.html`. Any individual level snapshot can be inspected identically by serving its `submissions/level-0X-.../` folder.

---

## Folder Structure

```text
.
├── .github/workflows/deploy.yml   # GitHub Pages deployment workflow
├── .nojekyll                      # Ensures direct static serving on GitHub Pages
├── 404.html                       # Branded static error page
├── index.html                     # Level 5 flagship storefront
├── robots.txt
├── assets/
│   ├── favicon.svg
│   └── images/                    # 49 optimized responsive WebP images (480w–1440w)
├── css/
│   ├── tokens.css                 # Palette, typography, spacing, motion tokens
│   └── styles.css                 # Base, layout, components, and section styles
├── js/
│   ├── animations.js              # Entrance masks, clip/stagger/count scroll observers, parallax & tilt
│   ├── app.js                     # Application entry & event wiring
│   ├── cart.js                    # Demo cart state & localStorage persistence
│   ├── catalogue.js               # Card & runway factories, search/sort query, cooldown guard
│   ├── config.js                  # Editable brand & placeholder contact details
│   ├── contact.js                 # Accessible client-side contact form validation
│   ├── ui.js                      # Quick-view modal, cart drawer, toast, switcher & dossier
│   └── data/products.js           # 12 structured products (4 Electronics, 4 Clothing, 4 Accessories)
├── docs/
│   ├── BRAND_BRIEF.md             # Brand exploration, identity, signature moment, anti-template list
│   ├── DESIGN_REVIEW.md           # Round 1 & Round 2 Creative Director review scores
│   ├── LINKEDIN_POST.md           # Draft internship showcase post (ready for manual posting)
│   ├── RTM.md                     # Requirement Traceability Matrix (20/20 VERIFIED)
│   ├── VIDEO_STORYBOARD.md        # 105-second screen-recording script
│   └── screenshots/               # Desktop & mobile verification captures across levels
├── submissions/                   # Self-contained runnable snapshots for Levels 1–5
├── ASSET_CREDITS.md               # Image provenance & licensing log
├── IMPLEMENTATION_NOTES.md        # Level-by-level architecture & engineering explanations
├── LEVEL_PROGRESS.md              # Progressive milestone ledger
└── QA_CHECKLIST.md                # Automated crawl, contrast, overflow, keyboard & Lighthouse log
```

---

## Known Limitations

- **Frontend-only scope:** Adding to bag, reviewing the bag, submitting the newsletter preview, and submitting the contact form operate purely in the browser (`localStorage` / DOM state) with no backend server, email relay, or payment processing.
- **Placeholder store details:** Contact email (`hello@example.com`) and location (`Address: placeholder`) in `js/config.js` are intentional demo placeholders to be replaced before any live publication.
- **Local HTTP required for ES modules:** Native ES module imports require HTTP/HTTPS (`python -m http.server`, Live Server, or GitHub Pages) rather than raw `file://` URLs.
