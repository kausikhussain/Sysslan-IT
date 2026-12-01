# Implementation Notes (Developer Study Log)

This document explains the architectural, design, and engineering choices made across all five progressive levels of the **LINTEL** internship storefront so every line of code can be walked through clearly in a technical review.

---

## Level 1 — Semantic HTML Structure

- **Why semantic landmarks first:** Rather than wrapping sections in generic `<div>` tags, Level 1 establishes a clean document outline using `<header>`, `<nav>`, `<main>`, `<section>` with `aria-labelledby`, `<article>`, and `<footer>`, plus a `<a href="#main-content">` skip link.
- **Explicit image geometry:** The Level 1 sample product (`Monolith Desk Speaker 01`) specifies `width="480"` and `height="600"` plus `srcset`/`sizes` from day one so the browser reserves exact 4:5 image space before CSS or JavaScript is introduced, eliminating Cumulative Layout Shift (CLS).
- **Minimal baseline:** Only a compact readable baseline `<style>` block sits in `<head>` at Level 1 so the document demonstrates pure HTML structure and anchor navigation (`#home`, `#products`, `#contact`) without visual frameworks.

---

## Level 2 — Editorial Design System & Styling

- **Design Tokens (`css/tokens.css`):** Centralizes the warm ivory (`#f4f0e8`), elevated cream (`#faf8f3`), honed limestone (`#eae3d5`), ink charcoal (`#181715`), and burnt sienna bronze (`#8c4b27`) palette along with fluid `clamp()` typography and 4/8px spacing values.
- **Typography Pairing:** Uses `Cormorant Garamond` (with italic accent spans) for editorial display headlines and `Plus Jakarta Sans` for UI copy and tabular-figure pricing (`.tnum`), loaded in a single Google Fonts request with `display=swap` and native fallbacks.
- **Product Card Discipline (`css/components.css`):** Cards use a `1px solid var(--color-border)` hairline border, `24px` (`--space-4` / `1rem`) inner padding, and an `aspect-ratio: 4 / 5` media box with `object-fit: cover` so every card aligns symmetrically regardless of viewport width.
- **Section Cadence:** Alternates light ivory, recessed limestone, editorial mosaic collections, dark inverse architectural storytelling, and a dark architectural footer so no two consecutive bands feel identical.

---

## Level 3 — Data-Driven Product Display

- **Structured Catalogue (`js/data/products.js`):** Stores 12 sample products (4 Electronics, 4 Clothing, 4 Accessories) with a uniform schema (`id`, `name`, `category`, `price`, `currency`, `image`, `imageAlt`, `short`, `details[]`, `badge`).
- **Single Reusable Card Factory (`js/catalogue.js`):** `createProductCard(product)` creates all 12 cards programmatically using `document.createElement` and `textContent`, ensuring structural consistency across categories without duplicating HTML markup or risking raw HTML injection.
- **Row Rhythm Guard:** Product cards keep `align-items: start` on the grid with a consistent `min-height: 3.2em` on `.product-card__short` so cards align cleanly across every row while allowing independent vertical expansion for product details in Level 4.

---

## Level 4 — Vanilla JS Interactivity & Form Validation

- **Delegated Catalogue Events (`js/app.js`, `js/catalogue.js`):** One delegated click listener on `#catalogue-grid` handles both Add-to-Cart and View-Details toggles for all 12 cards without binding 24 separate handlers or inline attributes.
- **Button Visual Feedback (`triggerAddButtonFeedback`):** Clicking `"Add to cart"` transitions the button to `.is-added` (deep cypress `#2c4a3b`), swaps the `+` icon to `✓`, updates the label to `"Added"`, and resets cleanly after `1600ms` via a `WeakMap` timer keyed per button.
- **Demo Cart State (`js/cart.js`):** Maintains a plain array of `{ id, qty }` synced via `subscribeCart` and guarded by `try/catch` around `localStorage` so disabled browser storage safely falls back to memory.
- **Smooth Details Accordion (`toggleProductDetails`):** Pairs `aria-expanded`, `aria-controls`, and CSS `grid-template-rows: 0fr -> 1fr` transitions for silky height expansion while keeping hidden panels non-tabbable via `[hidden]`.
- **Accessible Contact Validation (`js/contact.js`):** Uses `novalidate` with explicit error `<p role="alert">` elements linked via `aria-describedby`, marks failing inputs `aria-invalid="true"`, moves focus to the first failing input, and includes a persistent disclaimer (`Frontend demonstration. Your message is not sent or stored.`).

---

## Level 5 — Responsive Polish, Drawers, Accessibility & Performance

- **Consolidated Stylesheet Delivery:** Combining layout, component, and section rules into `css/styles.css` alongside `css/tokens.css` reduced serial render-blocking network roundtrips on mobile while keeping design variables cleanly isolated.
- **Drawer Focus Trapping & Background `inert` (`js/ui.js`):** Both the slide-over cart drawer and the full-screen mobile navigation menu share a unified `createModalController` helper that locks body scroll, sets `inert` on background landmarks (`#site-header`, `#main-content`, `footer`), traps `Tab`/`Shift+Tab` inside visible controls, closes on `Escape`, and returns focus to the exact trigger button.
- **Category Filtering & Editorial Collection Tiles (`js/app.js`):** Clicking either a filter chip (`All`, `Electronics`, `Clothing`, `Accessories`) or one of the asymmetric Collection tiles updates the catalogue grid and announces the updated count inside an `aria-live="polite"` status line.
- **LCP & Zero Forced-Reflow Tuning:** Keeping the hero `<img>` at `opacity: 1` from initial render while sliding the `.hero__curtain` overlay via `transform`, preloading the hero WebP with a `760w` mobile DPR candidate, loading Google Fonts asynchronously without inline handlers, and batching scroll/parallax reads inside `requestAnimationFrame` lifted throttled mobile Lighthouse scores to **96 Performance / 100 Accessibility / 100 Best Practices / 100 SEO**.
- **Relative Subpath Safety:** All stylesheet, script, image, `404.html`, and Open Graph links use relative paths (`css/...`, `js/...`, `assets/...`, `./`) paired with `.nojekyll` and `.github/workflows/deploy.yml` so the site runs identically at root or inside a GitHub Pages repository subpath.
