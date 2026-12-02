# QA Verification Checklist — LINTEL

All items below were executed after final HTML, CSS, and JavaScript updates against `http://127.0.0.1:4173/` via `qa_suite.py` in headless Chromium.

| Check | Status | Method | Observed Result |
|---|---|---|---|
| Asset & Link Crawl (Levels 1–5 + `404.html`) | [x] PASS | Playwright response listener + `naturalWidth > 0` audit | Zero local HTTP `>= 400` responses, `broken: []` across all `31` rendered `<img>` elements on `/`, all `30` `#` anchors resolve (`deadLinks: []`), and all progressive levels `level-01`..`05` + `404.html` pass `h1=1, broken=0` |
| Motion System & Reduced Motion Verification | [x] PASS | First-visit entrance, session reload, scroll sweep & `reduced_motion="reduce"` test | Hero entrance enters cleanly (<1.1s) and skips on session reload (`is-entered`); `[data-anim]` elements reveal cleanly (`animPending: 0`); `reduced_motion` yields 0 hidden elements |
| Quick-View Product Modal & Cart Toast Flow | [x] PASS | Click `View details`, toggle `Studio`/`Campaign` view, modal `Add to cart` -> Toast `"Bag"` -> Drawer `Esc` | Modal opens with `aria-expanded="true"`, swaps images cleanly, modal add triggers green `Added` state + visible `#cart-toast` (`1 item · $340.00`), clicking `"Bag"` transitions to drawer cleanly |
| Responsive Overflow Matrix (`360`–`1920px`) | [x] PASS | `scrollWidth - innerWidth` check across `360x800`, `375x812`, `390x844`, `430x932`, `768x1024`, `1440x900`, `1920x1080` | `overflow=0` at all 7 viewports; mobile snap carousels verified at `390x844` |
| Interactive Tap Targets (`>= 44px`) | [x] PASS | `getBoundingClientRect` check on all visible `a, button, input, select, textarea` | `sub-44px_targets=[]` across all 7 tested viewports (`360px` through `1920px`) |
| WCAG 2.1 AA Contrast Matrix | [x] PASS | Relative luminance calculation across 13 foreground/background token pairs | All 13 pairs PASS AA (`5.28:1` Accent on Ivory to `18.69:1` Ink on Card Surface) |
| Cart, Filtering, Search & Contact Validation | [x] PASS | Automated interaction walkthrough on `/` and `level-04` | Qty `+` updates count (`2`) & subtotal (`$680.00`), Clear empties bag (`0`), filter (`4`), empty search + reset (`12`), Contact error focus + char counter + valid confirmation PASS |
