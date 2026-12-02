# Implementation Notes (Developer Study Log)

This document explains the architectural, design, and engineering choices made across all five progressive levels of **LINTEL** so every file and function can be walked through cleanly during technical evaluation.

---

## Level 1 — Semantic HTML Structure

- **Semantic landmarks:** Uses `<header>`, `<nav>`, `<main>`, `<section>` with `aria-labelledby`, `<article>`, and `<footer>`, paired with `<a href="#main-content">` skip link.
- **Explicit image geometry:** Product `<img>` tags specify `width="480"` and `height="600"` plus `srcset`/`sizes` from Level 1 to reserve exact aspect ratio before CSS or JS executes.
- **Intentional plain baseline:** Level 1 includes only a compact `<style>` block for readability so progression from semantic skeleton to styled luxury storefront is crystal clear.

---

## Level 2 — Editorial Color-Chapter Design System

- **Multi-Chapter Token Palette (`css/tokens.css`):** Uses `--color-obsidian` (`#0e0d0b`), `--color-bg` (`#f3ede2`), `--color-forest` (`#111e19`), `--color-stone` (`#e6ddd0`), `--color-burgundy` (`#2a1014`), `--color-copper` (`#df8d5b`), and `--color-accent` (`#9c4a21`)—paired so every light and dark band exceeds WCAG 2.1 AA contrast (`5.28:1`–`18.69:1`).
- **Expressive Typography:** Pairs `Cormorant Garamond` oversized italic/roman headlines (`--text-monument: clamp(3.35rem, 8.2vw, 7.25rem)`) with `Plus Jakarta Sans` UI controls and tabular figures (`.tnum`).
- **Tactile Framing:** Cards use crisp top accent rules, `4:5` dark-backed image boxes, bordered structural grids (`.hero__ledger-grid`), and layered editorial collages (`.about-collage`).

---

## Level 3 — Data-Driven Product Display

- **Structured Catalogue (`js/data/products.js`):** Stores 12 sample objects (4 Electronics, 4 Clothing, 4 Accessories) with uniform properties (`id`, `indexNum`, `name`, `category`, `price`, `currency`, `image`, `altImage`, `imageAlt`, `materialTag`, `short`, `details[]`, `badge`, `arrival`).
- **Single Card Factory (`js/catalogue.js`):** `createProductCard(product)` constructs all 12 catalogue cards with native DOM APIs (`document.createElement` + `textContent`) rather than duplicating HTML blocks. Every card displays category label, tabular price, product name, short description directly beneath the title, optional secondary hover view (`altImage`), and UI-only action controls.
- **New Arrivals Runway Rail (`createArrivalCard`):** Highlights 5 standout drop pieces in a horizontal scroll-snap showcase (`#new-arrivals`).

---

## Level 4 — Vanilla JS Interactivity & Form Validation

- **Delegated Catalogue Events (`js/app.js`):** Single delegated listener on `#catalogue-grid` handles `"Add to cart"` feedback and `"View details"` accordions for all rendered cards.
- **Add-to-Cart State (`triggerAddButtonFeedback`):** Switches button class to `.is-added` (`#1d4d3a`), toggles `+` -> `✓`, sets label to `"Added"`, and automatically reverts via `WeakMap` after `1600ms`.
- **Observable Demo Bag (`js/cart.js`):** Maintains `{ id, qty }` inside `lintel_demo_cart_v1` `localStorage` wrapped cleanly in `try/catch` and pushes synchronized snapshots to `#cart-count` and the slide-over drawer.
- **Expandable Specs Accordion (`toggleProductDetails`):** Pairs `aria-expanded` with CSS `grid-template-rows: 0fr -> 1fr` height transitions and `[hidden]` focus prevention.
- **Accessible Contact Bureau (`js/contact.js`):** Live message character count (`#contact-char-count`), inline `role="alert"` errors via `aria-describedby`, `aria-invalid`, first-error focusing, confirmation panel, and reset button.

---

## Level 5 — Responsive Polish, Interactive Campaigns & Accessibility

- **Motion & Scroll Choreography Engine (`js/animations.js`):** Coordinates session-guarded `<1.05s` first-visit Hero line-mask reveals (`.is-entering` / `.is-entered`), once-only `IntersectionObserver` `[data-anim="clip" | "line" | "stagger"]` transitions, rAF quantitative count-ups (`data-count-to`), subtle hero & campaign pavilion parallax (`--hero-parallax`, `--watermark-x`), desktop fine-pointer 3D tilt, and an above-viewport reveal safety listener so anchor jumps never strand unrevealed content.
- **Split-Screen Quick-View Product Details Modal (`initProductModal`):** Triggered from Catalogue `"View details"`, New Arrivals `"Details"`, and Signature `"Inspect Object"`, presenting a 4:5 Studio/Campaign view switcher, full specifications, working Add to Cart with cypress confirmation state, and keyboard/Esc focus return synced with `aria-expanded`.
- **Anti-Jitter Cooldown & Confirmation Toast (`initCartToast`):** Guards buttons against `<150ms` accidental double-tap bounce while preserving rapid multi-item increments, and surfaces a floating bottom-right Obsidian & Copper notification (`#cart-toast`) with instant `"Bag"` drawer navigation.
- **Tall 3:4 New Arrivals Runway Posters (`createArrivalCard`):** Differentiates Chapter 03 visually from the Catalogue grid using full-bleed dark gradient posters and direct action pills.
- **Architectural Obsidian Hero & Edition Switcher (`initHeroSwitcher`):** Pairs full-bleed campaign background photography with an interactive 3-plate 3D pointer tilt stage (`01 Audio` / `02 Atelier` / `03 Plinth`).
- **Burgundy Collector's Stage (`initSignatureTabs`):** Keyboard-accessible `tablist`/`tabpanel` inspector allowing visitors to inspect flagship pieces, specs, and add directly to the bag without multi-screen whitespace voids.
- **Architectural Pavilion & Material Dossier (`initCampaignMaterials`):** Parallax architectural panorama with interactive tabs (`6061 Alloy`, `Cavalry Twill`, `Bridle Hide`).
- **Interactive Search, Sort & Empty State (`queryCatalogue`):** Filters across category pills, keyword query (`#catalogue-search`), price/name sorting (`#catalogue-sort`), inline return-to-all reset, and empty-results state.
- **Mobile-Bespoke Compositions:** Horizontal peek snap strip for Collections (`82%` width cards), horizontal touch runway for New Arrivals, full-width mobile drawer, `inert` background trapping (`createModalController`), and verified `0px` horizontal overflow + `>= 44px` tap targets from `360px` to `1920px`.
