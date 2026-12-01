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
| Level 5 — Final Website | [`submissions/level-05-final-website/`](submissions/level-05-final-website/index.html) & repo root `/` | Responsive mobile/desktop craft, category filter chips, slide-over cart drawer, signature showcase, demo dispatch, `404.html`, QA & Lighthouse tuning |

---

## Features Implemented

1. **Floating Scroll-Aware Header & Full-Screen Mobile Menu** — Active section indicator (`IntersectionObserver`), live bag counter, keyboard focus-trapped mobile drawer.
2. **Hero Curtain Reveal & Pointer Perspective Stage** — Sub-1s load reveal paired with subtle desktop fine-pointer 3D tilt (disabled automatically on touch & reduced motion).
3. **Interactive Discipline Tiles & Staggered Signature Showcase** — Asymmetric editorial compositions (`#collections`, `#signatures`) linking directly into filtered catalogue views.
4. **12-Piece Filterable Catalogue** — Reusable card template (`createProductCard`) with `All`, `Electronics`, `Clothing`, and `Accessories` filter chips, hover zoom, Add-to-Cart visual confirmation, and smooth `aria-expanded` specification panels.
5. **Slide-Over Cart Drawer (UI-Only)** — Thumbnails, unit prices formatted with `Intl.NumberFormat`, quantity `-`/`+` steppers, item removal, subtotal, empty state, and `"Review bag (demo)"` summary note.
6. **Client-Side Contact & Demo Newsletter Validation** — Inline `aria-describedby` alerts, `aria-invalid`, first-error focusing, confirmation screen with reset, and clear frontend demo disclaimers.

---

## How to Run Locally

Because the site uses native ES modules (`<script type="module">`), serve the directory over a local HTTP server rather than opening via `file://`:

```powershell
# Using Python 3 (built in on Windows/macOS/Linux)
python -m http.server 8080
# Then visit http://127.0.0.1:8080/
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
│   └── images/                    # 37 optimized responsive WebP images (480w–1440w)
├── css/
│   ├── tokens.css                 # Palette, typography, spacing, motion tokens
│   └── styles.css                 # Base, layout, components, and section styles
├── js/
│   ├── app.js                     # Application entry & event wiring
│   ├── cart.js                    # Demo cart state & localStorage persistence
│   ├── catalogue.js               # Reusable createProductCard() & details toggle
│   ├── config.js                  # Editable brand & placeholder contact details
│   ├── contact.js                 # Accessible client-side contact form validation
│   ├── ui.js                      # Drawers, focus trap, nav, parallax, tilt, demo dispatch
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
