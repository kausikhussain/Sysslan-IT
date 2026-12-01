# Creative Director Design Review — LINTEL

Inspected live Chromium renders at `1440×900` (desktop) and `390×844` (mobile), plus automated layout checks across `360`, `390`, `430`, `768`, `1024`, `1440`, and `1920px`.

---

## Round 1 Evaluation (Initial Level 5 Build)

| Criterion | Round 1 Score | Observations & Specific Defects Found |
|---|---|---|
| Typographic hierarchy | 9 / 10 | Strong `Cormorant Garamond` display contrast with italic accent and tabular pricing; however, Signature Piece #1 (`Monolith Desk Speaker 01`) wrapped its trailing `"01"` onto a narrow 4-column orphan line. |
| Composition and whitespace | 8 / 10 | Distinct rhythm across all 10 bands, but an off-screen `.cart-drawer` box shadow (`-16px 0 48px`) bled faintly along the extreme right viewport edge on desktop. |
| Image consistency | 9 / 10 | Cohesive warm neutral studio tone across all 12 products, with `ac-04` and `col-accessories` tightly cropped before build. |
| Product presentation | 9 / 10 | Crisp 4:5 hairline frames, clean Add-to-Cart cypress state (`✓ Added`), smooth grid-row detail expansion, zero icon duplication. |
| Motion quality | 9 / 10 | Quiet `<1.2s` hero curtain reveal, restrained pointer stage, subtle story parallax; respects `prefers-reduced-motion` and touch comfort. |
| Mobile craft | 8 / 10 | **12px horizontal overflow detected at `360px`** (`scrollWidth: 372`) caused by `.newsletter-wrap` keeping 12 grid tracks under `768px`; `.collection-tile__scrim` kicker/CTA text slightly crowded on 390px; cart drawer item title sat close to price. |
| Anti-template authenticity | 9 / 10 | Zero gradient blobs, zero glassmorphism clichés, distinct asymmetrical sections. |

### Actionable Fixes Applied Before Round 2
1. **360px Overflow Fix (`css/styles.css`):** Reset `.editorial-grid`, `.newsletter-wrap`, and `.signature-row` explicitly to `grid-template-columns: 1fr` at `@media (max-width: 768px)`.
2. **Off-Screen Drawer Shadow Bleed (`css/styles.css`):** Added `visibility: hidden` to closed `.cart-drawer` and `visibility: visible` on `.is-open` with zero-delay open visibility transition so focus moves cleanly and shadows never bleed off-screen.
3. **Signature Piece Column Balance (`css/styles.css`):** Widened `.signature-row__body` from 4 columns to 5 columns (`8 / 13` and `1 / 6`) so `"Monolith Desk Speaker 01"` sits on one balanced line.
4. **Mobile Collections, Hero Fold & Drawer Spacing (`css/styles.css`):** Wrapped `.collection-tile__scrim` cleanly at `<= 768px`, compacted mobile `.hero__specs` into 2 balanced columns so the hero photograph enters the `390×844` viewport fold, and improved spacing in `.cart-item__top`.
5. **Accessibility & Performance Polish (`index.html`, `js/ui.js`, `css/styles.css`, `robots.txt`):** Added `inert` page locking while drawers are open, fixed `#bag-trigger` accessible label-in-name match, consolidated CSS into `tokens.css` + `styles.css`, preloaded hero WebP (`760w` DPR target added), deferred scroll/parallax layout reads via `requestAnimationFrame`, and removed initial `opacity: 0.25` LCP render delay on `.hero__img`.

---

## Round 2 Evaluation (Final Verified Build)

| Criterion | Round 1 | Round 2 | Post-Fix Verification Notes |
|---|---|---|---|
| Typographic hierarchy | 9 / 10 | **9.5 / 10** | All three Signature Piece titles (`01`, `02`, `03`) sit balanced without orphan line wraps; Cormorant Garamond + Plus Jakarta Sans hierarchy reads effortlessly across desktop and mobile. |
| Composition and whitespace | 8 / 10 | **9.5 / 10** | Viewport edges are completely clean with zero drawer shadow bleed; 10 alternating sections preserve distinct editorial cadence. |
| Image consistency | 9 / 10 | **9 / 10** | All 12 products and 6 editorial frames share harmonized warm-neutral grading and load locally as WebP (`0` broken images). |
| Product presentation | 9 / 10 | **9.5 / 10** | 4:5 card grid aligns tightly; `✓ Added` cypress feedback, live bag badge, and smooth `View details` accordions all verify cleanly. |
| Motion quality | 9 / 10 | **9.5 / 10** | Curtain reveal completes cleanly without holding back LCP (`2.3s` mobile, `0.5s` desktop); desktop pointer tilt and story parallax remain subtle and disabled on touch/reduced motion. |
| Mobile craft | 8 / 10 | **9.5 / 10** | `0px` horizontal overflow across every tested width (`360px`–`1920px`), all tap targets `>= 44px`, full-width cart drawer and full-screen mobile menu verified. |
| Anti-template authenticity | 9 / 10 | **9.5 / 10** | Distinct bespoke fictional storefront identity (`LINTEL`) with authentic copy, transparent demo labels, and zero student-template hallmarks. |
