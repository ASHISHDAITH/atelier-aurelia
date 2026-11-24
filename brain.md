# Atelier Aurelia — Project Brain

## Vision

Atelier Aurelia is a new reconstruction of an ultra-luxury fine-jewellery and haute-joaillerie editorial experience under **The House of Light**. The historical project source was not recovered; do not imply that this code is a continuation of it.

## Technical stack

- Next.js 16.4.6 App Router, React/React DOM 19.3.1.
- TypeScript 6.0.3 with `strict: true`.
- Tailwind CSS 4.3.5 using the generated Next/Turbopack integration.
- ESLint 9.39.5 with `eslint-config-next` 16.4.6. ESLint 10 was excluded because Next's nested plugins do not declare support for it; npm marks the last ESLint 9 release as no longer supported upstream, so revisit when the Next plugin stack moves to ESLint 10.
- npm lockfile is committed.
- Development runtime installed for this setup: Node.js 26.13.1 LTS; npm 11.20.0.
- Exact registry version and peer information is captured in `docs/decisions/0001-initial-stack.md`. TypeScript 7.0.2 was excluded because the bundled `typescript-eslint` parser explicitly rejects TS 7.0.

## Design identity

Historical palette references: Warm Ivory `#EDE7DC`, Parchment `#D8CCBA`, Espresso `#2A211C`, and Aged Champagne `#B49A70`. This reconstruction adds Forest `#263C32`, Oxblood `#542D35`, and Midnight `#1B242D` as new design decisions. Display typography uses Cormorant Garamond; interface typography uses Manrope, both self-hosted with `next/font`.

## Architecture

- App Router page and editorial sections are Server Components by default.
- `MobileNavigation` uses a native modal `<dialog>` for focus containment and Escape handling. `CinematicHeroMedia` is a client island for reduced-motion/data-saver preferences, in-view playback, and static-poster fallback.
- `next/image` serves local, known-dimension JPEGs from `public/media/phase1/`.
- Desktop and mobile navigation expose the editorial collections and search. Phase 3 includes product discovery/PDP templates, but all verified product records remain empty, so no real product detail record is publishable. No booking endpoints or checkout routes exist.
- Metadata uses the reserved `atelier-aurelia.example` temporary URL; production domain is not configured.
- `app/layout.tsx` loads local Latin variable WOFF2 copies of Cormorant Garamond and Manrope with `next/font/local`. Both font files and their OFL-1.1 attribution are committed in `app/fonts/`; builds have no Google Fonts network dependency.

## Media strategy and constraints

- Original masters remain in `C:\jwellery\photo` and must not be altered.
- Five byte-identical image copies and one byte-identical model-and-necklace MP4 copy are used in the homepage. Source paths, byte sizes, hashes, metadata, roles, and selection notes are in `docs/media-provenance.md`.
- Every source asset is still marked `NEEDS_REVIEW` in the recovery inventory. Rights, product identity, gemstones, materials, and commercial use are unverified; images are editorial-only and no catalog claims are made.
- The original media remains untouched; only five selected stills and the one selected video copy are in the app. The rest of the original media is not included.
- A verified independent physical backup of the full source set is still pending.

## Current verified state

- New application directory: `C:\jwellery\atelier-aurelia`.
- Five asset copies were re-hashed against the recovery inventory and source files.
- Phase 1 homepage includes the cinematic model-and-necklace hero with a static fallback. Video source and destination hashes match. Lint, typecheck, build, homepage HTTP, poster HTTP, and partial video range delivery pass. Real-browser playback, responsive framing, and loop review remain pending; see `task.md` and `docs/quality-gates.md` for exact results.
- GitHub CLI is authenticated as `ASHISHDAITH`. The private repository `ASHISHDAITH/atelier-aurelia` is configured as `origin` on `main`. The initial push completed on 2026-11-24 and preserved the local history through `4437f7f` (`Fix offline font loading and production build`); GitHub's `main` ref matched the full pushed SHA, and the local working tree was clean. No original `photo/` or `recovery/` folder paths were tracked. The repository contains selected application media copies, whose publication rights remain UNKNOWN.

## Session history

- 2026-11-23: Installed Node.js LTS, checked npm versions and compatibility, scaffolded the app, implemented the editorial homepage, copied and documented five still assets, and passed typecheck/lint/build.
- 2026-11-23: Reviewed recovered MP4 contact sheets and locally decoded candidate clips; selected AA-0065 `Model_wearing_diamond_necklace_b2df0350_1080p-unmarked.mp4`. Added the unchanged MP4 copy, reduced-motion/data-saver-aware hero playback, in-view activation, muted inline playback, and poster fallback. Browser playback and loop seam still need verification.
- 2026-11-24: Authenticated GitHub CLI as `ASHISHDAITH`, verified the repository is private, configured `origin`, and pushed the existing `main` history. GitHub `main` matched `4437f7fdf08425c9fcc07be7f9f8763393ff99cc`; the local working tree was clean. Project documentation was then updated to reflect the completed code backup.

## Limitations

- The independent media backup is pending.
- Asset rights and commercial use remain unverified.
- No verified product catalogue or backend workflows exist; Phase 2 currently contains editorial concepts only.
- Lighthouse data is only reported if an actual measurement is available; historical results are not used.

## Phase 2 architecture

- Twelve static editorial collection routes share one template. Primary navigation routes to Women, Men, Kids, Gifts, High Jewellery, The Maison and the homepage Private Salon; the home collection index and footer expose the gemstone and metal paths.
- `lib/catalogue.ts` is the canonical taxonomy and editorial concept source. `verifiedProducts` is empty; visual references never imply a purchasable item.
- `lib/media-manifest.ts` maps ten stable video IDs to exact app paths, hashes, posters, placements and caveats. `docs/media-library.md` records all 88 stills and 10 films.
- Phase 2 has 21 new byte-identical app copies (12 stills, 9 videos); AA-0065 is reused from Phase 1. All copies match source size/hash, and source originals were left untouched.
- All stills were reviewed through the indexed contact sheets, and three representative timeline samples were decoded per video. Product facts and media rights remain pending.
- Collection filters compose across suggested audience, jewellery form, metal appearance, gemstone appearance and occasion. They operate on editorial concepts; there are no SKUs, live products, price, stock or certification.
- Non-hero films use native controls and `preload="none"`. AA-0065 is the sole autoplay film. Gift sequence: stills, AA-0098 preparation, then AA-0003 final presentation.

## Phase 3 storefront and discovery

- Phase 3 adds collection discovery, responsive desktop/mobile navigation, validated query search/facets/sort, verified-product cards and quick dossier, plus product detail/gallery/zoom/video templates.
- `verifiedProducts` remains empty. Product media resolution requires rights evidence and a known local media ID; product URLs are gated by a pre-render slug allowlist in `proxy.ts`.
- Eleven automated catalogue/discovery tests are in `lib/discovery.test.mjs` after the Phase 3A.1 mobile navigation assertion. Browser screenshots and visual QA remain pending because desktop Chrome cannot reach the local dev server from its network context. See `docs/phase3-implementation-report.md`.
- Phase 3A diagnostics found no host-visible Node listeners on ports 3000–3010 and no shell proxy variables; `gh` is unauthenticated. A tool-launched Next dev server reports ready inside its execution session but desktop Edge and separate PowerShell probes time out, indicating session/network isolation. Rights register lists all 27 app media files as UNKNOWN; none is cleared for commercial publication. See `docs/phase3a-release-readiness-report.md`.

## Phase 3A.1 mobile refinements and handoff (2026-11-24)

- Mobile hero uses the existing portrait poster with a portrait-focused crop and stronger copy shade. The cinematic video remains gated to viewports wider than 767px; existing reduced-motion and data-saver preferences still disable playback. Desktop source markup and desktop CSS were not changed, but the desktop composition has not been visually verified in a browser.
- Mobile navigation now has four discovery groups: By wearer, By gemstone, By material and By experience. All Jewellery, All Collections and Search remain in a compact utility row. Automated tests assert group labels and destination coverage.
- Verification on 2026-11-24: `npm.cmd run lint`, `npm.cmd run typecheck`, and `npm.cmd test` passed (11/11). `npm.cmd run build` was attempted and failed because the isolated build could not fetch Cormorant Garamond and Manrope from Google Fonts; no application source change was made for this environment failure.
- Browser inspection, genuine responsive screenshots, keyboard/focus behavior, browser console and real video playback remain pending. Phase 3A and Phase 3A.1 are open. Media rights/releases remain unknown, and no private GitHub remote is configured. No Phase 4 work has started.

## Phase 3A.2 offline font reliability (2026-11-24)

- The two exact Latin variable font resources already emitted by the previous Next Google font build were copied unchanged from ignored `.next/dev/static/media` into `app/fonts/`; their SHA-256 hashes matched at copy time. Cormorant Garamond and Manrope retain the original family roles, CSS variables, and used 400/500/600 weights. No package dependency was added.
- `app/layout.tsx` now uses `next/font/local`, removing the build-time Google Fonts request. OFL-1.1 license and attribution are committed alongside the files.
- Verification and route results are recorded in `docs/quality-gates.md` and `docs/phase3a-release-readiness-report.md`. Browser QA and media rights/releases remain pending. The private GitHub backup was completed on 2026-11-24; see the dated verification entry in the release-readiness report. Phase 3A remains open; no Phase 4 work has started.

## Phase 3A.3 Gift mobile hero and film posters (2026-11-24)

- Gift mobile uses dedicated AA-0099 4:5 art direction cropped from AA-0001; the landscape desktop image source and other collection compositions remain unchanged in source. Mobile places title, copy and link below the image on a dark panel.
- Gift films preserve AA-0098 preparation then AA-0003 final presentation, now with unique local frame posters AA-0100 (5.0 sec) and AA-0101 (4.0 sec). Playback remains native, user initiated, inline and `preload="none"`.
- Regression coverage verifies Gift ordering, unique local posters and unchanged non-Gift poster mappings. Derivative dimensions, hashes, methods and UNKNOWN rights are documented.
- Desktop/mobile browser review, genuine screenshots, playback, keyboard/focus, console and overflow checks remain pending. Phase 3A remains open; no Phase 4 work started.

## Phase 4A performance engineering (2026-11-24)

- Started from clean Phase 3A.3 commit `42b6ce1` on local branch `feat/phase-4a-performance`; previous commits and the private remote history were not rewritten. No push or merge occurred.
- Production baseline and final audits cover `/`, `/collections/gifts`, `/collections/women`, `/collections/high-jewellery`, and `/search`, three Lighthouse runs per route in desktop and simulated-mobile profiles. Raw JSON reports and baseline/final Turbopack graph exports are retained in `docs/performance/evidence/`; medians and caveats are in `docs/phase4a-performance-report.md`.
- `next/image` collection `sizes` now match the actual two-column mobile card grid; editorial posters use responsive dimensions; measured route LCP images load eagerly with high fetch priority. Removing duplicate native `video poster` requests leaves the separately mapped optimized image as its visible poster layer. Source media, Gift poster IDs/order and video behavior are unchanged.
- Collection image transfer decreased 76–89% in the tested mobile Gifts/Women/High Jewellery routes; home desktop image bytes decreased about 84.5%. Final mobile LCP: Home 2,938 ms, Gifts 3,075 ms, Women 2,152 ms and High Jewellery 2,136 ms. Scores/TBT varied; these lab results do not establish field INP/CWV.
- Lint, typecheck, 13 tests and production build passed in a clean archive checkout. Reinstall in the primary folder is still blocked by Windows `EPERM` on its existing SWC native binary; the package files remain unchanged. Browser manual QA is deferred. All 27 media rights/releases and independent original-media backup remain pending. Phase 3A stays open; no Phase 4B/4C/4D work started.

## Phase 4B security audit (2026-11-24)

- Audited the static/editorial attack surface, dependency tree and production behavior. Added shared response headers, report-only CSP, local image optimizer restrictions and explicit route allowlists; added security tests and production smoke coverage.
- `npm audit` and `npm audit --omit=dev` reported zero advisories. Lint, typecheck, 18 tests, production build (25 static pages) and security smoke passed in a clean archive checkout. See `docs/phase4b-security-report.md` for precise output and environmental caveat.
- CSP remains report-only after observed inline Next bootstrap notices; HSTS awaits a real HTTPS deployment. Browser evidence, media rights/releases and independent original-media backup remain open. Phase 3A remains open.

## Phase 4C private selection (2026-11-24)

- Added a six-item device-local selection tray and side-by-side comparison routes. Versioned localStorage holds stable product IDs only; IDs are revalidated against active records on hydration and cross-tab changes.
- `verifiedProducts` remains empty. No production test products are introduced; editorial cards receive no selection action and the selection/compare routes render designed empty states.
- The comparison uses only validated product fields and labels absent optional facts “Not provided”; zero price and null price retain distinct meanings. Architecture and privacy details are in `docs/phase4c-selection-report.md`.
- Browser storage is best-effort, unencrypted local browser storage. No accounts, cookies, API, backend or analytics were added. Phase 3A manual QA, rights/releases and independent original-media backup remain open.
