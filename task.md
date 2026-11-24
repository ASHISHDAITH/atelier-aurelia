# Atelier Aurelia — Milestones

## Phase 3A — Visual QA and release readiness

- [x] Inspect baseline, working tree, recent Git history, remotes, project ignore rules, and quality documentation.
- [x] Diagnose server/browser connection issue: server runs in isolated tool session; desktop Edge and separate PowerShell cannot reach its port. No host-visible Node listener on ports 3000–3010.
- [x] Create a SHA-256-matched rights register for all 27 selected app media files; all remain UNKNOWN.
- [x] Separate technical checks from legal/publication approval in a media checklist.
- [x] Record release-readiness results, GitHub status, and remaining gates.
- [ ] Capture real desktop/mobile screenshots and complete interactive/browser QA; pending reachable local browser/server environment.
- [ ] Record licences, rights holders, brand clearance, and model/property releases; currently unavailable.
- [x] Authenticate GitHub, configure the private `origin` remote, and push the existing `main` history to `ASHISHDAITH/atelier-aurelia` on 2026-11-24; pushed commit `4437f7f` verified on GitHub.
- [ ] Phase 3A remains open until browser evidence and media approvals are in place. The private GitHub code backup was completed on 2026-11-24; the independent physical backup of the original media set remains pending.

## Phase 3A.1 — Mobile editorial refinements and handoff

- [x] Refine mobile hero poster crop, copy contrast and hero spacing; mobile viewports use the existing still poster while desktop-sized viewports retain the existing video path.
- [x] Reorganize mobile navigation into By wearer, By gemstone, By material and By experience, retaining All Jewellery, All Collections and Search utility destinations.
- [x] Add an automated assertion for the four group labels and existing route destinations.
- [x] Run lint, typecheck and existing test suite on 2026-11-24; all passed, including 11/11 tests.
- [x] Production build blocker resolved in Phase 3A.2 with local font files; see the verification record below.
- [ ] Browser QA: desktop/mobile composition, genuine screenshots, keyboard/focus, console and real video playback remain pending. No screenshot is claimed or included.
- [ ] Media rights and applicable release approval remain pending. The private GitHub code backup was completed on 2026-11-24. Phase 3A remains open; Phase 4A work is tracked below.

## Phase 3A.2 — Offline font reliability and production build

- [x] Reuse exact Cormorant Garamond and Manrope Latin variable WOFF2 files from the existing Next-generated cache; verify byte identity and record SIL OFL 1.1 licenses/attribution.
- [x] Replace `next/font/google` with `next/font/local` while preserving font-family variables and the existing design's 400/500/600 weight usage.
- [x] Run lint, typecheck and production build with invalid external proxy settings; all passed, demonstrating no build-time font download.
- [x] Verify build output includes `/` and all 17 `/collections` paths in the prerender manifest.
- [x] Update architecture/design/quality/release documents with actual command results.
- [ ] Complete browser screenshots, keyboard/focus/console/video QA and media rights/releases. The private GitHub code backup is complete; the independent original-media backup remains pending. No Phase 4 work.

## Phase 3A.3 — Gift mobile hero and editorial film correction

- [x] Add Gift-only 4:5 mobile art direction and a non-overlapping copy panel; preserve desktop image source and other collection styles.
- [x] Give AA-0098 and AA-0003 distinct local story posters; retain user-initiated native playback.
- [x] Add regression tests for Gift order/poster relationships and unchanged non-Gift media mappings.
- [x] Document derivatives, methods, hashes and unresolved rights/release state.
- [ ] Manually inspect Gift page in Edge at desktop and mobile sizes; capture genuine screenshots.
- [ ] Check widths 320, 360, 375, 390, 414 and 430 px for overflow and image/text framing.
- [ ] Verify both film posters and playback, keyboard/focus, console and reduced-motion behavior.
- [ ] Obtain media rights and applicable release approval. Phase 3A remains open; do not begin Phase 4.

## Phase 3 — Complete luxury storefront and product discovery

- [x] Add validated product schema, evidence requirements, SKU convention checks and expanded material/gem taxonomy.
- [x] Add collection index, query search, composable verified-product filters and sorting.
- [x] Add product cards, quick dossier, detail template, gallery navigation/zoom and rights-gated media.
- [x] Add ten automated catalogue/discovery tests and Phase 3 documentation.
- [x] Preserve the Phase 2 baseline; no Phase 4 work.
- [ ] Browser QA and desktop/mobile screenshots; local browser/server networking prevented review.
- [ ] Verify product identity, media usage rights and release requirements before populating the catalogue.
- [x] Configure the private GitHub remote and push the preserved local history on 2026-11-24.

## Phase 0 — Recovery and asset intelligence

- [x] Inventory 98 recovered assets and generate contact sheets.
- [x] Hash original media and verify no source changes during Phase 0.
- [x] Document historical implementation limits and new rebuild decisions.
- [ ] Verify a separate physical backup of all original media; pending because no independent drive was available.
- [ ] Human review of potential visual duplicates, product facts, and usage rights.

## Phase 1 — Technical foundation and first editorial homepage

- [x] Create new application root at `C:\jwellery\atelier-aurelia`.
- [x] Verify current stable framework/tool versions and record dependency pins.
- [x] Use strict TypeScript, Tailwind CSS 4, current ESLint config, and npm lockfile.
- [x] Add responsive design tokens, typography, navigation, homepage sections, SEO metadata, and favicon.
- [x] Copy five selected recovered images without modifying originals; record provenance and hashes.
- [x] Add lint, typecheck, build, and production-server checks.
- [x] Initialize local Git in the application root and review tracked files/diff before initial commit.
- [x] Authenticate GitHub and create/configure a private remote; the existing history was pushed and verified on 2026-11-24.
- [ ] Complete visual, keyboard, responsive, and console review in a browser; this session could not connect browser automation to the local server.
- [ ] Verify a separate physical backup of all original media; pending because no independent drive was available.

## Phase 1A — Cinematic video hero

- [x] Review recovered video contact sheets and decode candidate model, packaging, boutique, and presentation clips locally.
- [x] Copy the selected AA-0065 model-and-necklace video byte-for-byte; record metadata and source/destination SHA-256.
- [x] Add native muted, inline, metadata-preloaded hero video with in-view playback and static poster fallback.
- [x] Respect reduced-motion and browser data-saver preferences; avoid loading the film until the hero is in view.
- [ ] Verify real-browser autoplay, reduced-motion, mobile/desktop framing, browser console, and network transfer.
- [ ] Review the loop boundary; decoded start/end frames show different model poses.
- [ ] Review commercial rights and model/product facts before public use.

## Phase 2 — Product catalogue and media architecture

- [x] Define separate audience, jewellery form, metal appearance, gemstone appearance and occasion taxonomy.
- [x] Establish a future SKU format and verified-product validation boundary; create no invented SKUs or product records.
- [x] Add twelve statically generated editorial collection routes with one shared template and composable filters.
- [x] Assign a primary placement to each of ten recovered videos and implement the gift preparation/presentation sequence.
- [x] Visually review 88 stills using all indexed contact sheets and decode three timeline samples from each of ten videos.
- [x] Copy selected editorial assets byte-for-byte, verify size/hash and document stable IDs/provenance; original media untouched.
- [x] Add media library, taxonomy, benchmark adaptation and video placement docs; update architecture and design references.
- [x] Run typecheck, lint and production build; request every collection route and local media path, including a video byte-range and Next image-optimization request.
- [ ] Complete real-browser mobile/desktop, keyboard/menu, reduced-motion, console and screenshot review; Chrome cannot reach the command environment's local server (`ERR_CONNECTION_TIMED_OUT`). No screenshots are claimed.
- [ ] Verify rights, source, model/property releases and product facts before public commercial use.

Phase 2 close-out audit: `docs/phase2-final-report.md`. TypeScript, lint, build, all 12 collection routes and all 27 public media files were freshly verified on 2026-11-23. The Phase 2 changes are committed; browser QA, rights clearance and independent backup remain pending.

The catalogue contains editorial references only. It intentionally has no product SKUs, specs, pricing, availability, certifications or operational gift services. The supplied benchmark is a design reference, not a verified live-market audit. Independent physical backup and commercial rights checks remain open.

## Phase 3 — Luxury storefront

- [ ] Build product discovery, search, filtering, sorting, Quick Dossier, product details/gallery/loupe, and Maison editorial routes.

## Phase 4A — Performance

- [x] Preserve Phase 3A.3 commit `42b6ce1` and create local branch `feat/phase-4a-performance`.
- [x] Record three-run desktop and simulated-mobile Lighthouse medians for five production routes before and after measured changes; preserve reports and analyzer exports in `docs/performance/evidence/`.
- [x] Correct responsive image `sizes`, eager/high-priority route LCP image delivery, and duplicate eager native video poster requests while preserving mapped poster images and media files.
- [x] Review Turbopack module graphs, route resource transfers, video loading, CSS/fonts and production cache headers; no dependency, asset or architecture changes were needed.
- [x] Run lint, typecheck, 13 tests and production build; all passed in a clean archive checkout of the same baseline plus final source. The primary worktree's `npm ci` remains blocked by Windows `EPERM` on its existing SWC binary; see the report.
- [x] Document results, budget and caveats in `docs/phase4a-performance-report.md`.
- [ ] Continue LCP investigation on Home and Gifts; their current simulated-mobile medians remain above 2,500 ms. Women and High Jewellery are below this lab diagnostic threshold.
- [ ] Complete manual desktop/mobile browser visual inspection, genuine screenshots, keyboard/focus, console and real video playback. This remains deferred; no screenshots or visual sign-off are claimed.
- [ ] Resolve rights/releases for all 27 application media files and verify an independent backup of original media. Phase 3A remains open; no Phase 4B/4C/4D work started.

## Phase 4B — Security

- [ ] Review dependencies, headers, media routes, input handling, and security regressions.

## Phase 4C — Private Selection Tray

- [x] Add a locally persistent tray capped at six active verified product IDs, with no demo production records.
- [x] Add accessible selection and side-by-side comparison routes, selected-product cards, remove/clear actions, and empty catalogue states.
- [x] Test selection, validation, persistence helpers and comparison values with isolated fixtures; see `docs/phase4c-selection-report.md`.
- [x] Lint, TypeScript, 35 tests, production build (27 outputs), Phase 4B security smoke and four route/header assertions passed in the clean verification checkout.
- [ ] Perform responsive browser QA, keyboard/focus and storage interaction review. The Edge automation tool could not establish browser URL confidence; no screenshots were captured. Populated tray QA also waits on verified products.
- [ ] Preserve separate Phase 3A browser/screenshots, media-rights/release and original-media backup gates. No Phase 4D or Phase 5 implementation.

## Phase 4D — Concierge backend

- [ ] Add validated server-side receipt, durable storage, delivery, abuse controls, and honest success/error behavior.

## Phase 5 — Private Client Experience

- [ ] Define and implement secure accounts, preferences, request history, and privacy lifecycle.

## Phase 6 — Final QA and launch

- [ ] Complete end-to-end, accessibility, responsive, security, performance, backup/restore, deployment, and launch review.

## Phase 4B security audit (2026-11-24)

- [x] Audit routes, query handling, rendering sinks, redirects, local media handling, environment-secret patterns, and dependency inventory.
- [x] Add shared response controls, constrain local image optimization to `/media/**`, and enforce canonical collection and unpublished-product route behavior at the request boundary.
- [x] Add automated security regression tests and a production HTTP smoke script.
- [x] Record dependency audit, production checks, residual controls and limits in `docs/phase4b-security-report.md`.
- [ ] CSP enforcement and HSTS activation remain deployment decisions after nonce-capable rendering and a real HTTPS domain are available.
- [ ] Phase 3A browser screenshots, keyboard/focus, console and video verification; rights/releases for all 27 media files; independent original-media backup remain open. Phase 3A is not closed.
