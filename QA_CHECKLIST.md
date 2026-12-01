# QA Verification Checklist — LINTEL

All items below were checked after the final code/CSS edits against a local HTTP server (`http.server`) serving `e:\Sysslan IT`.

| Check | Status | Command / Method | Observed Result |
|---|---|---|---|
| Asset & Link Crawl (zero 404s, zero broken images) | [x] PASS | `python .../scratch/qa_suite.py` (Playwright response listener + DOM `img.naturalWidth > 0`) | `httpErrors: []`, `brokenImages: []`, all 25 `#` anchors resolve (`exists: true`), `404.html` renders cleanly |
| Console & Runtime Error Capture | [x] PASS | `python .../scratch/qa_suite.py` (desktop `1440×900` & mobile `390×844` full click-through) | `consoleErrors: []`, `pageErrors: []` across load, filter, add, drawer, details, newsletter, and contact flows |
| Responsive Overflow Matrix (`360`–`1920px`) | [x] PASS | `python .../scratch/qa_suite.py` (`scrollWidth <= innerWidth` at `360, 390, 430, 768, 1024, 1440, 1920`) | `overflow_all_ok: True` (`360<=360`, `390<=390`, `430<=430`, `768<=768`, `1024<=1024`, `1440<=1440`, `1920<=1920`) |
| Mobile Tap Targets (`>= 44px` at `390px`) | [x] PASS | `python .../scratch/qa_suite.py` (`getBoundingClientRect` on buttons, chips, menu, bag) | `tapTargetsBelow44: []` (all visible interactive controls meet `>= 44px` height & width) |
| Keyboard Walkthrough, Focus Trap & `Esc` | [x] PASS | `python .../scratch/check_final_qa.py` + `qa_suite.py` (`Tab` 10× inside open drawer, `Esc` close) | `focus_trap_all_inside: True` across all 10 `Tab` steps; `Esc` closes drawer & returns focus to `bag-trigger` (and `menu-toggle` for mobile menu) |
| WCAG 2.1 AA Color Contrast Check | [x] PASS | `python .../scratch/audit_perf_contrast.py` (relative luminance audit across 12 palette pairs) | All 12 foreground/background pairs PASS AA (`5.29:1` min, `16.34:1` max) |
| Lighthouse Mobile Audit | [x] PASS | `npx.cmd --yes lighthouse <url> --output=json --chrome-flags="--headless=new --no-sandbox"` | **Performance: 96**, **Accessibility: 100**, **Best Practices: 100**, **SEO: 100**, **LCP: 2.3 s**, **CLS: 0.011**, **FCP: 1.6 s**, **TBT: 130 ms** |
| Lighthouse Desktop Audit | [x] PASS | `npx.cmd --yes lighthouse <url> --preset=desktop --output=json` | **Performance: 100**, **Accessibility: 100**, **Best Practices: 100**, **SEO: 100**, **LCP: 0.5 s**, **CLS: 0.005**, **FCP: 0.4 s**, **TBT: 0 ms** |
| Interactive Functional Flows | [x] PASS | `python .../scratch/qa_suite.py` | Filter Clothing (`4` cards, `"Showing 4 objects in Clothing"`), Add-to-Cart feedback & 1.6s revert, `View details` `aria-expanded` toggle, drawer stepper & `"Review bag (demo)"`, Contact invalid focus move (`contact-name`) + valid confirmation & reset |
