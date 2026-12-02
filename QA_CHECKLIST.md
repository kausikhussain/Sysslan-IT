# QA Verification Checklist — LINTEL

All items below were checked after the final CSS and HTML updates against the local HTTP server (`http://127.0.0.1:4173/`) via `qa_suite.py` in headless Chromium.

| Check | Status | Method | Observed Result |
|---|---|---|---|
| Asset & Link Crawl (Levels 1–5 + `404.html`) | [x] PASS | Playwright response listener + `naturalWidth > 0` audit | Zero local HTTP `>= 400` responses, `broken: []` across all 29 rendered `<img>` elements on root, all 28 `#` anchors resolve cleanly |
| Runtime & Console Errors | [x] PASS | Playwright `pageerror` & `response` hooks during click-through | `page_errs: []`, `local_bad: []` (`fonts.googleapis.com` blocked when sandbox has no external DNS, clean fallback stack verified) |
| Responsive Overflow Matrix (`360`–`1920px`) | [x] PASS | `scrollWidth - innerWidth` check across `360x800`, `375x812`, `390x844`, `430x932`, `768x1024`, `1440x900`, `1920x1080` | `overflow=0` at all 7 viewports; mobile collections snap strip verified without clipping at `390x844` |
| Interactive Tap Targets (`>= 44px`) | [x] PASS | `getBoundingClientRect` check on all visible `a, button, input, select, textarea` | `sub-44px_targets=[]` across all 7 tested viewports (`360px` through `1920px`) |
| WCAG 2.1 AA Contrast Matrix | [x] PASS | Relative luminance calculation across 13 foreground/background token pairs | All 13 pairs PASS AA (`5.28:1` Accent on Ivory to `18.69:1` Ink on Card Surface) |
| Progressive Levels 1–4 Snapshots | [x] PASS | Automated load + functional checks on `submissions/level-01`..`04` | Level 1 (`h1=1`, `broken=0`), Level 2 (`h1=1`, `broken=0`), Level 3 (`h1=1`, `broken=0`), Level 4 (cart `+1` + details expand PASS) |
| Interactive Functional Flows | [x] PASS | Automated click/type/Esc walkthrough on `/` | Hero Plate Switcher `01->02->01`, Category filter `Clothing` (`4` cards), Search empty state + reset (`12` cards), Price Sort (`$165.00`), `.is-added` + 1.6s revert, `View details` expand, Cart Drawer `Esc` + `"Review bag (demo)"`, Material Dossier tabs, Contact validation errors + confirmation, Demo Dispatch newsletter |
