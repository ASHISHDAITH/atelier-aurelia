# Phase 18 — User-Led Edge Acceptance Checklist

Open a **new Edge tab** at **http://127.0.0.1:3006**, keep browser zoom at 100%, and first confirm that the page loads. The refined Phase 18A build is Next.js 16.4.6 build `f6FlCpSy7iWiODhmiokHn`. A listener for this build was not visible from the last command-environment check; verify the Edge page actually serves this build before capturing evidence.

Capture genuine, unedited screenshots in `docs/phase18/evidence/screenshots/`; save each with route, CSS viewport and capture date recorded. The seven owner-supplied screenshots are pre-Phase18A baseline images under `docs/phase18a/evidence/before/`; do not use them as after evidence.

## Viewports

- [ ] 360×800
- [ ] 390×844
- [ ] 430×932
- [ ] 768×1024
- [ ] 1024×768
- [ ] 1280×800
- [ ] 1440×900
- [ ] 1920×1080

## Pages

- [ ] Homepage: announcement, navigation, hero crop/focal point, heading/wrapping, folio, editorial sections, collection index, footer.
- [ ] Collections index and four discovery groups: wearer, occasion, expression, The Current Edit.
- [ ] Women, Men, Kids, Unisex & Shared Signatures.
- [ ] Everyday, Work & Professional, Wedding, Engagement, Anniversary, Festive, Birthday, Celebrations, Gifting.
- [ ] Contemporary / Gen Z, Timeless & Heirloom, Minimal, Statement, Sculptural, Romantic, Heritage, Nature-inspired.
- [ ] The Current Edit: date, descriptions, links, media and no unsupported popularity claims.
- [ ] Gifts, High Jewellery, remaining existing collections, Search, Selection Tray, Comparison.

## Interaction and accessibility

- [ ] Desktop and mobile navigation destinations; open/close, touch, active states, no clipping/overlap or stuck scroll lock.
- [ ] Seven cross-filter scenarios: Women+Wedding; Men+Everyday; Kids+Birthday; Contemporary+Gifting; Timeless+Anniversary; Sculptural+Evening; Mixed Metals+Everyday. Confirm destinations and honest empty states.
- [ ] Search with results and no results; combined filters, removal/reset, sort.
- [ ] Tab / Shift+Tab, visible focus, skip link, menu keyboard support, Escape, focus restoration, labels/names, headings/landmarks, image alternatives, empty states, contrast, text scaling, zoom/reflow and reduced motion.
- [ ] AA-0065 homepage, AA-0098 gift preparation, AA-0003 gift presentation: source/poster, playback, pause/resume, controls, muted/inline behavior, load/fallback, reduced-motion, data-saver and mobile behavior.
- [ ] DevTools Console and Network: errors, hydration warnings, failed fonts/images/video, redirects, 4xx/5xx, response headers and unexpected third-party requests.

Report the actual Edge version, each route/viewport, screenshot filenames, results and reproduction steps for any defect. No browser QA result should be inferred from a build or HTTP check.
