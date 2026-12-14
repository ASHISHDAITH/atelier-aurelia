# Phase 17 — Runtime Acceptance Summary

Verification used production build ID `1PE5NXO1j6dh0KgmznSt9` on branch `feat/phase-4c-private-selection` at unchanged HEAD `0e8636159dd24e4b73ff32e73db4557116d5c78f`. The server was started and stopped by the verification process. No files were staged or committed.

## Automated checks

- ESLint: passed.
- TypeScript: passed.
- Node test suite: 39 passed, 0 failed.
- Production build: passed; 83 pages generated.
- Source inventory: 51 discovery routes; no duplicate paths or invalid taxonomy records.
- The verified product catalogue remains empty; discovery imagery and editorial filters do not represent purchasable products.
- Discovery HTTP responses: 51/51 returned HTTP 200 with expected titles, H1, canonicals, mapped related links and content markers. Current Edit titles are intentionally distinct in metadata.
- Core, canonical collection, alias and invalid-path checks: 28/28 acceptance assertions passed. Two unknown discovery paths returned a streamed not-found UI with `noindex` and HTTP 200; Next.js documents this status for streamed `notFound()` responses. The camel-case `currentEdit` path is a valid alias and declares the hyphenated canonical URL.
- Cross-filter checks: 7/7 passed, including empty intersections and the Current Edit dimension.
- Security smoke: passed. Required response headers passed 5/5; known image optimization returned 200, disallowed path returned 400.
- Media HTTP delivery: all 30 registered files returned successful HEAD responses; video byte-range checks for AA-0065, AA-0098 and AA-0003 returned 206 with `video/mp4`.

Detailed per-route data is in `routes/route-verification.csv`; source route inventory is in `routes/discovery-routes.csv`; filter results are in `routes/filter-verification.csv`; per-asset delivery is in `media/media-http-checks.csv`.

## Browser-only acceptance

Not completed. The isolated in-app browser could not connect to `127.0.0.1:3005` (`ERR_CONNECTION_TIMED_OUT`). No Edge interaction or screenshot capture was performed. Visual composition, responsive viewports, JavaScript console/hydration errors, client network failures, keyboard and focus behavior, actual video decode/playback, poster selection, reduced-motion and data-saver behavior remain unverified. See `visual/visual-acceptance-report.md` and `accessibility/manual-review.md`.

## Release status

Phase 17 runtime checks are recorded; collection experience acceptance remains pending browser evidence. Phase 3A stays OPEN. All 30 media-rights statuses remain UNKNOWN; independent backup and restore of the 98 original files remain pending; there is no approved field-performance origin/data or release-owner authorization. Commercial publication remains NOT CLEARED. Phase 4D and Phase 5 remain deferred.
