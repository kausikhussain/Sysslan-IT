<div align="center">

  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/hero-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/assets/hero-light.png" />
    <img src="./docs/assets/hero-dark.png" alt="LINTEL — Architectural Everyday Objects Editorial Storefront (Sysslan IT Internship Levels 1–5)" width="100%" />
  </picture>

  <br /><br />

  <a href="#architecture-and-es-modules">
    <img src="https://img.shields.io/badge/HTML5-Semantic%20DOM-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5 Semantic DOM" />
  </a>
  &nbsp;
  <a href="#editorial-chapters">
    <img src="https://img.shields.io/badge/CSS3-5%20Tonal%20Chapters-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3 5 Tonal Chapters" />
  </a>
  &nbsp;
  <a href="#architecture-and-es-modules">
    <img src="https://img.shields.io/badge/Vanilla%20JS-ES%20Modules-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="Vanilla JS ES Modules" />
  </a>
  &nbsp;
  <a href="#progressive-levels--mobile-qa">
    <img src="https://img.shields.io/badge/Build%20Tools-Zero%20Dependencies-111E19?style=for-the-badge" alt="Zero Dependencies" />
  </a>
  &nbsp;
  <a href="#progressive-levels--mobile-qa">
    <img src="https://img.shields.io/badge/WCAG%202.1-AA%2B%20Verified-1D4D3A?style=for-the-badge" alt="WCAG 2.1 AA+ Verified" />
  </a>
  &nbsp;
  <a href="#quick-start--documentation">
    <img src="https://img.shields.io/badge/Internship-Levels%201--5%20Complete-9C4A21?style=for-the-badge" alt="Levels 1-5 Complete" />
  </a>

  <br /><br />

  **[Overview](#overview)** &nbsp;·&nbsp;
  **[Editorial Chapters](#editorial-chapters)** &nbsp;·&nbsp;
  **[Catalogue &amp; Bag](#commerce-catalogue-and-bag)** &nbsp;·&nbsp;
  **[Levels 1–5 &amp; Mobile QA](#progressive-levels--mobile-qa)** &nbsp;·&nbsp;
  **[ES Module Architecture](#architecture-and-es-modules)** &nbsp;·&nbsp;
  **[Quick Start &amp; Docs](#quick-start--documentation)**

</div>

---

<a id="overview"></a>
## Overview

**LINTEL** (*"Objects of quiet permanence"*) is the **Sysslan IT Solutions Web Development Internship Project** — an architectural editorial e-commerce storefront engineered progressively across all **five official internship levels** with semantic **HTML5**, custom **CSS3** design tokens ([`tokens.css`](css/tokens.css), [`styles.css`](css/styles.css)), and modular **vanilla JavaScript ES modules** (`0` frameworks, `0` npm runtime dependencies, `0` build step). Uniting five cohesive surface chapters (`Obsidian`, `Gallery Ivory`, `Deep Forest`, `Honed Stone`, and `Deep Burgundy`) paired with `Cormorant Garamond` + `Plus Jakarta Sans` typography, LINTEL spans acoustic hardware, structured natural-fiber tailoring, and bridle carry across `12` catalogued study pieces and `49` responsive WebP images.

> [!NOTE]
> **Demonstration Scope Disclosure:** LINTEL is a fictional frontend e-commerce demonstration. **Add to Cart**, the quick-view bag feedback, and the slide-over bag drawer persist strictly in client-side `localStorage` (`lintel_demo_cart_v1`); no orders or card payments are processed. Contact details in [`js/config.js`](js/config.js) (`hello@example.com`, `Address: placeholder`) are clearly labeled demo placeholders, and inquiry/dispatch forms validate purely in the browser ([`js/contact.js`](js/contact.js)).

---

## Core Engineering Highlights

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <h3>5 Tonal Surface Chapters &amp; Typography</h3>
      <p>
        Built around architectural contrast pairs (<a href="css/tokens.css"><code>css/tokens.css</code></a>): Obsidian (<code>#0E0D0B</code>), Gallery Ivory (<code>#F3EDE2</code>), Deep Forest (<code>#111E19</code>), Honed Stone (<code>#E6DDD0</code>), and Deep Burgundy (<code>#2A1014</code>) accented with terracotta copper (<code>#DF8D5B</code> / <code>#9C4A21</code>), exceeding WCAG 2.1 AA across all 13 verified color pairs (<code>5.28:1</code>–<code>18.69:1</code>).
      </p>
    </td>
    <td width="50%" valign="top">
      <h3>Modular Vanilla ES Architecture</h3>
      <p>
        Clean separation across <a href="js/app.js"><code>app.js</code></a>, <a href="js/catalogue.js"><code>catalogue.js</code></a>, <a href="js/cart.js"><code>cart.js</code></a>, <a href="js/ui.js"><code>ui.js</code></a>, <a href="js/animations.js"><code>animations.js</code></a>, <a href="js/contact.js"><code>contact.js</code></a>, and <a href="js/data/products.js"><code>products.js</code></a> using native DOM factories and delegated listeners.
      </p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>Motion Choreography &amp; Inert Focus</h3>
      <p>
        <a href="js/animations.js"><code>animations.js</code></a> runs session-guarded <code>&lt;1.05s</code> hero line masks, one-shot clip/stagger scroll reveals with above-viewport safety recovery, subtle parallax, fine-pointer 3D tilt, and full <code>prefers-reduced-motion</code> compliance alongside <code>inert</code> modal trapping.
      </p>
    </td>
    <td width="50%" valign="top">
      <h3>Levels 1–5 Archive &amp; 20/20 RTM QA</h3>
      <p>
        Each internship milestone ships as its own self-contained runnable snapshot under <a href="submissions/"><code>submissions/</code></a>, traced 20/20 against requirements (<a href="docs/RTM.md"><code>RTM.md</code></a>) and verified across 7 viewports from <code>360px</code> to <code>1920px</code> with <code>0px</code> overflow.
      </p>
    </td>
  </tr>
</table>

---

<a id="editorial-chapters"></a>
## Multi-Chapter Editorial Experience

<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/showcase-chapters-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/assets/showcase-chapters-light.png" />
    <img src="./docs/assets/showcase-chapters-dark.png" alt="LINTEL Multi-Chapter Storefront — Ivory Brand Philosophy, Deep Forest Disciplines Triptych, Honed Stone New Arrivals Runway, and Deep Burgundy Collector's Signature Stage" width="100%" />
  </picture>
</div>

<br />

- **Obsidian Chiaroscuro Hero &amp; 3-Plate Switcher (`#home`)**: Features a sub-`1.05s` curtain reveal on first visit, desktop fine-pointer 3D stage perspective, interactive `01 Audio` / `02 Atelier` / `03 Plinth` plate selector, and a 4-column edition ledger.
- **Gallery Ivory Story Collage (`#about`)**: Pairs monumental `Cormorant Garamond` headlines with a double-exposed hardware/travertine collage and numbered engineering index (`01`–`03`).
- **Deep Forest Asymmetric Triptych (`#collections`)**: Showcases **Electronics**, **Clothing**, and **Accessories** (`04` pieces each), filtering directly into the catalogue on click and switching into an `82%`-width horizontal peek snap carousel on mobile viewports.
- **Honed Stone Runway Rail &amp; Deep Burgundy Collector's Stage (`#new-arrivals`, `#signatures`)**: Combines a 5-piece `3:4` dark gradient poster carousel with a keyboard-accessible `tablist`/`tabpanel` inspector highlighting signature specifications and instant bag controls.

---

<a id="commerce-catalogue-and-bag"></a>
## Catalogue, Quick-View Modal, Bag &amp; Dossier

<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/showcase-commerce-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/assets/showcase-commerce-light.png" />
    <img src="./docs/assets/showcase-commerce-dark.png" alt="LINTEL Commerce Controls — Filterable 12-Piece Catalogue, Quick-View Modal with Studio/Campaign Switcher and Added Toast, Slide-Over Obsidian Bag Drawer, and Architectural Material Dossier" width="100%" />
  </picture>
</div>

<br />

- **Single Factory 12-Piece Catalogue (`#products`, [`catalogue.js`](js/catalogue.js))**: `createProductCard()` renders all `12` pieces across `Electronics (4)`, `Clothing (4)`, and `Accessories (4)` with live category chips, keyword search (`#catalogue-search`), price/name sorting (`#catalogue-sort`), empty-results recovery, secondary hover crossfades, and smooth CSS Grid `0fr -> 1fr` specification accordions.
- **Split-Screen Quick-View Modal &amp; Confirmation Toast ([`ui.js`](js/ui.js))**: Inspects any item from the Catalogue, New Arrivals, or Signature Stage with a **Studio View / Campaign View** toggle, cypress confirmation button (`.is-added`, `#1D4D3A`), `<150ms` accidental double-tap cooldown guard, and a floating bottom-right notification (`#cart-toast`) with one-click `"Bag"` drawer navigation.
- **Slide-Over Obsidian Bag Drawer ([`cart.js`](js/cart.js))**: Displays live quantity steppers, formatted subtotals via `Intl.NumberFormat`, item removal, `Clear`, empty-bag recovery, and an explicit `"Review bag (demo)"` disclosure.
- **Architectural Pavilion &amp; Material Dossier (`#campaign`)**: Combines a parallax concrete pavilion backdrop with interactive material specimen tabs (`6061 Alloy`, `Cavalry Twill`, `Bridle Hide`).

---

<a id="progressive-levels--mobile-qa"></a>
## Progressive Levels 1–5 &amp; Mobile QA

<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/showcase-levels-mobile-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/assets/showcase-levels-mobile-light.png" />
    <img src="./docs/assets/showcase-levels-mobile-dark.png" alt="LINTEL Progression & Mobile QA — Level 1 Semantic Baseline, Accessible Inquiry Bureau, 390x844 Mobile Triptych/Menu/Bag, and Measured Audit Stats" width="100%" />
  </picture>
</div>

<br />

- **Level 1 through Level 5 Snapshots ([`submissions/`](submissions))**: Preserves clean, self-contained runnable stages so reviewers can inspect progressive growth from an unstyled HTML5 semantic baseline (`level-01-structure`) up to the multi-chapter flagship (`level-05-final-website`) plus branded [`404.html`](404.html).
- **Accessible Inquiry Bureau (`#contact`, [`contact.js`](js/contact.js))**: Provides live character guidance (`#contact-char-count`), inline `aria-describedby` alerts, automatic first-error focus management, and clear client-only confirmation feedback.
- **Responsive Viewport &amp; Accessibility Verification**: Live headless Chromium checks verified `0px` horizontal overflow (`scrollWidth <= innerWidth`) across desktop (`1440×900`) and mobile (`390×844`) — matching [`QA_CHECKLIST.md`](QA_CHECKLIST.md)'s `360px`–`1920px` matrix — with zero broken images (`33/33` rendered on `/`) and all interactive hit targets `>= 44px`.

---

<a id="architecture-and-es-modules"></a>
## ES Module Architecture &amp; Project Tree

<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/architecture-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/assets/architecture-light.png" />
    <img src="./docs/assets/architecture-dark.png" alt="LINTEL Architecture — Semantic HTML5 & Token System, Vanilla ES Module Graph, Motion/Inert Accessibility & Progressive Level 1–5 QA" width="100%" />
  </picture>
</div>

<details>
<summary><b>Inspect Progressive Level 1–5 Milestone Snapshots</b></summary>

<br />

| Milestone | Self-Contained Snapshot | Engineering Scope ([`LEVEL_PROGRESS.md`](LEVEL_PROGRESS.md)) |
| :--- | :--- | :--- |
| **Level 1 — Structure** | [`submissions/level-01-structure/`](submissions/level-01-structure/index.html) | Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), skip link, `<title>`, single `<h1>`, `Home / Products / Contact`, `1` sample product |
| **Level 2 — Styling** | [`submissions/level-02-styling/`](submissions/level-02-styling/index.html) | Warm palette tokens, `Cormorant Garamond` + `Plus Jakarta Sans` scale, styled nav/footer, consistent `4:5` cards |
| **Level 3 — Product Display** | [`submissions/level-03-product-display/`](submissions/level-03-product-display/index.html) | All `12` products (`Electronics`, `Clothing`, `Accessories`) rendered from a single `createProductCard()` DOM template with UI-only cart buttons |
| **Level 4 — Interactivity** | [`submissions/level-04-interactivity/`](submissions/level-04-interactivity/index.html) | `.is-added` button feedback &amp; `1.6s` auto-revert, live bag counter, `View details` / `Hide details` toggle, accessible contact validation |
| **Level 5 — Flagship Site** | [`submissions/level-05-final-website/`](submissions/level-05-final-website/index.html) | Full 5-chapter storefront matching root [`index.html`](index.html): Hero switcher, Arrivals runway, Burgundy stage, Dossier, Search/Sort, Quick-View Modal, Bag Drawer &amp; [`404.html`](404.html) |

</details>

<details>
<summary><b>Inspect Complete Repository Directory Structure</b></summary>

<br />

```text
Sysslan-IT/
├── .github/workflows/deploy.yml   # GitHub Pages static deployment workflow
├── .nojekyll                      # Disables Jekyll processing on GitHub Pages
├── 404.html                       # Branded static error fallback page
├── index.html                     # Flagship Level 5 semantic storefront
├── robots.txt
├── assets/
│   ├── favicon.svg
│   └── images/                    # 49 responsive WebP photos & campaign studies (480w–1440w)
├── css/
│   ├── tokens.css                 # Multi-chapter palette, type scale, spacing & easing tokens
│   └── styles.css                 # Complete responsive layout, modals, drawer & motion rules
├── js/
│   ├── animations.js              # Session hero reveal, scroll observers, count-ups, parallax & tilt
│   ├── app.js                     # Application entry point & delegated DOM wiring
│   ├── cart.js                    # Demo cart state & localStorage persistence (lintel_demo_cart_v1)
│   ├── catalogue.js               # Card & runway factories, search/sort engine & cooldown guard
│   ├── config.js                  # Brand metadata, currency formatter & demo placeholders
│   ├── contact.js                 # Accessible contact validation & char counter
│   ├── ui.js                      # Hero switcher, signature tabs, material dossier, modal, toast & drawer
│   └── data/products.js           # 12 structured objects across 3 categories
├── submissions/                   # Self-contained runnable builds for Level 1 through Level 5
├── docs/
│   ├── assets/                    # Dual-theme dark & light README showcase graphics
│   ├── screenshots/               # Archived Playwright Level 1–5 desktop & mobile captures
│   ├── BRAND_BRIEF.md             # Brand identity, signature moments & differentiation
│   ├── DESIGN_REVIEW.md           # Creative Director review iterations & fix log
│   ├── LINKEDIN_POST.md           # Prepared internship milestone post draft
│   ├── RTM.md                     # Requirement Traceability Matrix (20/20 VERIFIED)
│   └── VIDEO_STORYBOARD.md        # 105-second walkthrough script
├── ASSET_CREDITS.md               # Media generation & licensing log
├── IMPLEMENTATION_NOTES.md        # Deep technical study notes across Levels 1–5
├── LEVEL_PROGRESS.md              # Progressive milestone completion table
└── QA_CHECKLIST.md                # Full verification checklist & audit log
```

</details>

---

<a id="quick-start--documentation"></a>
## Quick Start &amp; Documentation

### Local HTTP Preview

> [!IMPORTANT]
> Because LINTEL loads native ES modules (`<script type="module" src="js/app.js">`), launch the folder over local HTTP rather than opening `index.html` directly via `file://`.

```powershell
# 1. Clone the repository
git clone https://github.com/kausikhussain/Sysslan-IT.git
cd Sysslan-IT

# 2. Serve locally with Python (zero dependencies needed)
python -m http.server 4173 --bind 127.0.0.1
# Visit http://127.0.0.1:4173/ or preview any stage at /submissions/level-0X-.../
```

Alternatively, open [`index.html`](index.html) with **VS Code Live Server**, or deploy the static tree directly using [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

> [!TIP]
> **Verified in This Session:** Served the root storefront over local HTTP in headless Chromium across desktop (`1440×900`) and mobile (`390×844`) viewports: all `33` rendered `<img>` elements reported `naturalWidth > 0`, `overflowDesktop: 0`, `overflowMob: 0`, `consoleErrors: []`, `pageErrors: []`, and `failedLocalRequests: []`.

<details>
<summary><b>Documentation &amp; QA Suite Index (9 Companion Docs)</b></summary>

<br />

| Document | Scope |
| :--- | :--- |
| [`IMPLEMENTATION_NOTES.md`](IMPLEMENTATION_NOTES.md) | Architectural explanation across Levels 1–5 (`tokens`, DOM factories, animation safety) |
| [`LEVEL_PROGRESS.md`](LEVEL_PROGRESS.md) | Level 1–5 status ledger and runnable snapshot directory mapping |
| [`QA_CHECKLIST.md`](QA_CHECKLIST.md) | Repository Playwright verification across assets, motion, quick-view modal, contrast &amp; viewports |
| [`docs/RTM.md`](docs/RTM.md) | Official Requirement Traceability Matrix (`20 / 20 VERIFIED`) |
| [`docs/DESIGN_REVIEW.md`](docs/DESIGN_REVIEW.md) | Creative Director Round 1 &amp; Round 2 visual defects &amp; contrast metrics (`5.28:1`–`18.69:1`) |
| [`docs/BRAND_BRIEF.md`](docs/BRAND_BRIEF.md) | Brand identity strategy, typography pairing &amp; surface tonal direction |
| [`docs/VIDEO_STORYBOARD.md`](docs/VIDEO_STORYBOARD.md) | 105-second walkthrough recording plan |
| [`docs/LINKEDIN_POST.md`](docs/LINKEDIN_POST.md) | Prepared internship showcase summary copy |
| [`ASSET_CREDITS.md`](ASSET_CREDITS.md) | Image generation, naming convention &amp; placeholder transparency log |

</details>

---

<div align="center">

**LINTEL** · *Objects of quiet permanence* · Sysslan IT Solutions Web Development Internship (Levels 1–5 Complete)

</div>
