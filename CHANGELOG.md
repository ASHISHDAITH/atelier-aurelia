# Changelog

## 2026-11-24 — Phase 4A measured performance work

- Recorded three-run production Lighthouse medians for desktop and simulated mobile across Home, Gifts, Women, High Jewellery and Search, with compressed reports and Turbopack analyzer exports under `docs/performance/evidence/`.
- Corrected collection image `sizes` to match the two-column card layout and adjusted the editorial poster sizes. Audited routes show substantially lower collection image transfer, especially on mobile.
- Prioritized each route's measured hero/LCP image and removed duplicate eager native video poster fetches where the separately mapped, Next-optimized poster image is already rendered; source video and poster mappings remain unchanged.
- Preserved design, content and client boundaries. Lint, TypeScript, 13 tests and production build pass in a clean archive checkout; see `docs/phase4a-performance-report.md` for environment limitations, noisy lab metrics and remaining gates. Manual browser QA, media rights/releases and original-media backup remain pending. No Phase 4B/4C/4D work started.

## 2026-11-24 — Phase 3A.3 Gift mobile hero and editorial films

- Added a Gift-only 4:5 mobile art-directed hero and a separate copy panel below it. Desktop retains the original landscape image source; other collection layouts are unchanged.
- Added unique local posters for AA-0098 (5.0 sec, preparation) and AA-0003 (4.0 sec, final presentation). Films remain user initiated with native controls and no preload.
- Added regression coverage and documented derivatives and UNKNOWN rights. Browser screenshots, real playback, keyboard/focus, console, overflow and rights/release checks remain pending. Phase 3A remains open; no Phase 4 work started.

## 2026-11-24 — Private GitHub code backup

- Created and verified `ASHISHDAITH/atelier-aurelia` as a private repository and configured the local `origin` remote over HTTPS.
- Pushed the existing `main` history without rewriting commits. The initial remote ref matched `4437f7fdf08425c9fcc07be7f9f8763393ff99cc`; the local working tree was clean after the push.
- The private repository backs up the application and selected app media copies. It is not an independent backup of the original recovered-media set; media rights/release review and browser QA remain open.

## 2026-11-24 — Phase 3A.2 offline font reliability

- Replaced build-time `next/font/google` imports with `next/font/local` using unchanged Latin variable WOFF2 resources for Cormorant Garamond and Manrope from the existing Next-generated cache. The current design still uses the original 400/500/600 weights and CSS tokens.
- Added the SIL Open Font License 1.1 text and family attributions with the font files. No runtime CDN or package dependency was added. Font sources live in `app/fonts/` and Next emits bundled static assets without an extra public copy.
- `npm.cmd run lint`, `npm.cmd run typecheck`, `npm.cmd test` (11/11), and `npm.cmd run build` passed. The build ran with invalid external proxy settings and generated the homepage plus all 17 `/collections` paths. No browser QA was performed; media rights/releases and GitHub backup remain open. No Phase 4 work started.

## 2026-11-24 — Phase 3A.1 mobile editorial refinements

- Refined the mobile hero height, poster focal position, copy shade and spacing. At viewport widths up to 767px the existing portrait poster is used without mounting the hero video; desktop video markup and desktop styles were left unchanged. Reduced-motion and data-saver playback safeguards remain in place.
- Reorganized mobile navigation into By wearer, By gemstone, By material and By experience, with All Jewellery, All Collections and Search retained as utility destinations. Added an automated test for the four groups and route coverage.
- Verification: lint and typecheck passed; `npm.cmd test` passed 11/11. The latest production build attempt failed while fetching the existing Cormorant Garamond and Manrope Google Fonts because the build environment could not establish the network connection. Browser QA and screenshot capture were not performed.
- Phase 3A remains open. Responsive screenshots, keyboard/focus and console checks, real-browser video playback, media rights/releases, and private GitHub remote are still pending. No Phase 4 work started.

## 2026-11-23 — Phase 3A release-readiness review

- Diagnosed the browser timeout: the Next dev server reports ready in the tool execution session, but host-visible PowerShell and Edge cannot reach its port; no Node listener exists on host ports 3000–3010. No firewall changes or process termination were made.
- Added a 27-row, SHA-256-matched media rights register. Rights holder, licence, brand clearance and applicable releases remain UNKNOWN; all assets are marked not cleared for commercial publication.
- Added a technical-vs-legal media publication checklist and Phase 3A release-readiness report. No Phase 4 work was started.
- `gh auth status` reports unauthenticated; no remote or repository was created. Browser checks and screenshots remain pending; none are claimed.

## 2026-11-23 — Phase 3 storefront and product discovery

- Added collection index, expanded responsive navigation, search and composable audience, type, exact metal, gemstone and occasion filters with sorting.
- Added validated product discovery cards, quick dossier, detail page, gallery navigation/zoom, and rights-evidence-gated image/video delivery. No verified products are published.
- Added a pre-render product slug gate for true HTTP 404 responses and ten built-in Node tests.
- `npm.cmd run build`, `npm.cmd run lint`, `npm.cmd run typecheck` and `npm.cmd test` passed after sequential verification. Desktop/mobile visual QA remains pending because Chrome could not connect to the local server.

## 2026-11-23 — Phase 2 catalogue architecture and editorial media

- Added twelve static collection paths using one shared page template: Women, Men, Kids, Gifts, Diamond, Emerald, Ruby, Sapphire, Pearls, Precious Metals, High Jewellery and The Maison.
- Added one canonical taxonomy source for audience, form, metal appearance, gemstone appearance and occasion. Cross-facet filtering is composable and labeled as visual inference; the verified product set remains empty.
- Established a future SKU convention and core record validation without assigning fictional SKUs, prices, product specifications, stock status or certifications.
- Added the central ten-film manifest, selected nine additional MP4 copies plus twelve still-image copies, and verified each destination against source size and SHA-256. AA-0065 reuses the Phase 1 byte-identical copy.
- Reviewed all 88 indexed stills on their contact sheets and decoded three representative time samples from all ten videos. Generated boards/storyboards remain internal references; exact duplicate stills are marked.
- Assigned one primary location to each film. Gifts progress from stills to AA-0098 “Prepared with care” placement to AA-0003 final packaging. The clips are not described as recipient unboxing or confirmed gift services.
- Added full media library, catalogue taxonomy, benchmark adaptation and video placement documents; updated provenance, architecture, design, project brain and milestone checklist.
- Real-browser responsive/accessibility review, final lint/build/runtime checks and source-rights review remain pending until recorded as complete.

## 2026-11-23 — Phase 1A cinematic hero

- Reviewed recovered video contact sheets and decoded samples from candidate model, packaging, boutique, and presentation videos locally with FFmpeg; original media was not modified or uploaded.
- Selected AA-0065 (`Model_wearing_diamond_necklace_b2df0350_1080p-unmarked.mp4`): a single model-and-necklace campaign composition with a slow angle change and hand gesture. Rejected AA-0069 because its video contains a multi-panel storyboard layout.
- Copied one byte-identical MP4 (2,806,201 bytes; H.264/AAC stereo; 1920×1080; 8.165-second container with a 7.910-second video stream; SHA-256 `525f6f020e71f1065e6ee2ac7a76d78d767796a6cb1112868211e25778a5704d`) to `public/media/phase1/model-wearing-diamond-necklace-editorial.mp4`. The existing portrait remains the static poster.
- Added native muted inline playback with `preload="metadata"`, in-view activation, reduced-motion and data-saver fallback, playback-error fallback, and responsive focal positioning.
- Browser playback, network transfer, loop boundary, and responsive visual checks remain pending; source and destination hashes match.

## 2026-11-23 — Phase 1 foundation and editorial homepage

- Scaffolded a new Next.js App Router project at `C:\jwellery\atelier-aurelia` using `create-next-app`; Git initialization was disabled during scaffold.
- Selected releases after npm registry and peer checks: Next.js 16.4.6, React/React DOM 19.3.1, Tailwind CSS 4.3.5, TypeScript 6.0.3, ESLint 9.39.5, and `eslint-config-next` 16.4.6. TypeScript 7.0.2 and ESLint 10.15.0 were queried but not retained because the Next stack's bundled parser/plugins do not currently support those versions.
- Replaced the generated starter view with a responsive editorial homepage, design tokens, metadata, favicon, semantic anchor navigation, and an accessible mobile menu.
- Copied five selected still-image assets to `public/media/phase1/` and recorded source, destination, size, and SHA-256 in `docs/media-provenance.md`.
- No product catalogue, shopping flow, booking form, backend, or account functionality was added.
- `npm run typecheck`, `npm run lint`, and `npm run build` pass. The production build statically prerenders `/`, `/_not-found`, and `/icon.svg`.
- Phase 0 independent physical backup remains pending; this session did not modify the original masters or recovery records.

## 2026-11-24 — Phase 4B security audit

- Added shared security response headers, a restrictive report-only CSP, local image optimizer path allowlisting, and request-boundary allowlists for collection/product routes. Unknown and nested collection/product paths now return explicit 404 responses, including under streamed rendering.
- Added security regression tests and a built-in Node production smoke script. No dependencies or lockfile changes were required. Full and production-only npm audits reported zero advisories.
- Verification details and deployment limits are in `docs/phase4b-security-report.md`. CSP is report-only after 17 expected inline Next bootstrap notices; HSTS awaits HTTPS configuration. Phase 3A browser/publication gates remain open.

## 2026-11-24 — Phase 4C private selection and comparison

- Added a local-only selection tray capped at six validated active products, a dedicated selection page and a side-by-side documented-facts comparison.
- Persisted a versioned list of product IDs only; malformed, stale, duplicate, unpublished and over-capacity values are normalized. Browser storage failure falls back to in-memory state and storage events synchronize tabs.
- The production catalogue remains empty. No editorial reference has an Add to Selection control; selection and comparison routes present honest empty states until verified products exist. Automated and build results are recorded in `docs/phase4c-selection-report.md`.
