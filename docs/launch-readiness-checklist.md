# Atelier Aurelia — Launch Readiness Checklist

**Status as of 2026-11-25:** Engineering QA complete for the current local build. **Commercial launch is NOT CLEARED.** Keep the site private until all publication gates below are satisfied.

## Engineering QA

- [x] ESLint, TypeScript, 35 automated tests and production build passed.
- [x] Production security smoke passed; 20 expected page routes returned 200, invalid product/collection routes returned 404, and 30 public media files returned 200.
- [x] Edge screenshots captured at exact desktop/mobile/tablet viewports and reviewed; no mobile horizontal overflow from 320 to 430 px.
- [x] Keyboard skip link, visible focus, mobile menu Enter/Escape and focus restoration were exercised.
- [x] Axe WCAG 2 A/AA, 2.1 AA and 2.2 AA scans reported zero violations on eight desktop routes, five mobile routes and the open mobile menu after the contrast correction.
- [x] Desktop hero and both user-initiated Gifts films played; reduced-motion left the static homepage poster visible.
- [x] Three local performance runs and their limits are documented.
- [x] No P0/P1 defect remains in the checked scope; `verifiedProducts` remains empty.
- [ ] Recheck axe's context-dependent/incomplete items manually before any publication.
- [ ] Rerun `npm audit` and `npm audit --omit=dev` when `registry.npmjs.org` is reachable; current audit was unavailable due DNS `ENOTFOUND`.
- [ ] Obtain field performance/INP evidence after a real HTTPS deployment; current timings are local, unthrottled lab data only.

## Media publication clearance — BLOCKING

- [ ] Establish creator/generator, commissioning party and current rights holder for every asset.
- [ ] Record written licence/assignment, commercial website/marketing scope, territory, term and derivative permissions.
- [ ] Review all third-party marks, packaging/trade dress, artwork, identifiable people and locations; file necessary releases/permissions.
- [ ] Verify generation terms and source inputs where applicable.
- [ ] Approve substantiated product facts separately from visual suggestions.
- [ ] Review and update the register for **all 30 current rows** only when evidence exists. Current statuses are all `UNKNOWN` and publication is not approved.
- [ ] Obtain legal/brand-owner approval for final placements.

## Independent recovery backup — BLOCKING

- [ ] Connect/select separate physical or independently administered storage with sufficient capacity.
- [ ] Copy the original `C:\jwellery\photo` set without modifying or mirroring destructively.
- [ ] Compare every file by SHA-256 and preserve the verification CSV, copy log and summary.
- [ ] Perform a restore test from the independent backup and record its result.
- [ ] Keep the original source directory untouched. A same-drive or code-repository copy is not an independent media backup.

Prior inventory: 98 files, 123,835,703 bytes (about 118.1 MiB). No independent media backup or restore test is currently verified.

## Deployment and public release

- [ ] Do not publish until media rights/releases and the independent backup gates are complete.
- [ ] Configure a real HTTPS production domain before enabling HSTS.
- [ ] Keep CSP in report-only mode until a nonce-compatible enforcement plan is validated against Next.js runtime scripts.
- [ ] Confirm final deployment scope, domain, monitoring and rollback plan separately before release.

Phase 4D concierge, Phase 5 private-client accounts, authentication, checkout, backend and booking remain deferred and are not launch-ready features.


## Phase 7 evidence gates (reviewed 2026-12-10)

- [ ] Independent original-media backup and restore test — blocked until a clearly separate physical/independent device is identifiable. No copy was attempted.
- [ ] Commercial rights and release review — all 30 register entries remain UNKNOWN.
- [ ] Fresh dependency audit — blocked by registry DNS ENOTFOUND; dependency tree inspection alone does not clear it.
- [ ] Manual accessibility review — not completed; Edge control stopped before interaction because current URL confidence was unavailable. Phase 6 Axe incomplete details were not retained.
- [ ] Field performance — unavailable without a real authorized origin and field source.
- [ ] Phase 3A commercial publication and launch remain NOT CLEARED. See docs/phase7/phase7-release-clearance-report.md.

## Phase 8 release-gate reconciliation (2026-12-10)

- [ ] Separate physical original-media backup: blocked; only internal NVMe disk 0/C: detected. The 98/98 manifest hash match proves source consistency, not backup completion.
- [ ] Representative restore: not run; no independent source exists.
- [ ] Commercial media rights: blocked; all 30 assets remain UNKNOWN.
- [x] Dependency audit: complete after targeted compatible lockfile fix; current full and production npm audits report zero vulnerabilities.
- [ ] Accessibility: open; homepage structure was observed at verified local Edge URL, but the user stopped Computer Use before keyboard review and fresh Axe scan.
- [ ] Field performance: unavailable; no real origin/RUM/CrUX evidence.
- [ ] Browser regression: HTTP checks passed 20 routes, two expected 404s, 30 media files and security smoke. Browser console/keyboard/video sign-off remains open.
- [ ] Phase 3A remains open. Release decision: NOT READY — EVIDENCE GATES OPEN.
## Phase 9 launch gate update (2026-12-10)

- [ ] Independent backup and restore: blocked until a separate physical or approved independent destination is available.
- [ ] Commercial media rights: all 30 registered assets remain UNKNOWN; no commercial use cleared.
- [ ] Current dependency security: npm ping passed; full and production audits both zero; no Phase 9 dependency change.
- [ ] Accessibility/browser: pending separate authorization. Phase 8 homepage observation is historical; no fresh Axe, keyboard, console or screenshot evidence.
- [ ] Field performance: unavailable without a real authorized staging/production origin and field data.
- [ ] Keep Phase 3A open. Final release decision remains NOT READY — EVIDENCE GATES OPEN.

## Phase 10 gate register (2026-12-10)

- [ ] Engineering browser/accessibility evidence: Phase 8 automated and HTTP results are historical; manual browser authorization is pending.
- [x] Source integrity: historical 98/98 source-manifest match, explicitly separate from backup completion.
- [ ] Independent backup: blocked; only internal NVMe disk 0/C: found.
- [ ] Restore test: not run.
- [ ] Commercial rights: all 30 remain UNKNOWN; per-asset document requests are listed in docs/phase10/media-rights-evidence-intake-checklist.csv.
- [x] Dependency security: Phase 9 current audits reported zero; no dependency changes since.
- [ ] Fresh Axe/manual review: pending explicit authorization.
- [ ] Field performance: unavailable; real origin and privacy-approved measurement are required.
- [ ] Phase 3A remains open; no launch authorization.

## Final release assessment (2026-12-10)

- [x] Current lint, TypeScript, 35 tests, production build, security smoke, 20 valid route checks, two expected 404s, gifting alias redirect, and 30 media HTTP checks completed successfully.
- [ ] Independent original-media backup and representative restore. Phase 10 found only the internal NVMe containing C:; no backup copy exists.
- [ ] Commercial-use rights and applicable releases for all 30 registered media assets. All remain UNKNOWN.
- [ ] Manual browser/accessibility checks and fresh Axe output after separate explicit browser authorization.
- [ ] Real authorized staging/production origin and field performance evidence, or an explicitly accepted pre-release limitation.
- [ ] Release-owner authorization after evidence review.

Phase 3A remains OPEN. Release decision: **NOT READY — EVIDENCE GATES OPEN**. Detailed evidence: `final-remediation-report.md`, `final-release-blockers.md`, and `final-verification-matrix.csv`.

## Phase 12 media rights update (2026-12-10)

- [x] All 30 assets have individual intake records, requests, and source-defined placement mappings.
- [ ] Rights clearance: 30 UNKNOWN, 0 APPROVED, 0 RESTRICTED; authentic licence/release evidence is still required.
- [ ] Commercial publication remains NOT CLEARED. Review `phase12/phase12-rights-clearance-report.md`.

## Phase 17 acceptance status (2026-12-12)

- [x] Build and automated code checks: lint, TypeScript, 39 tests, production build (83 pages).
- [x] Runtime acceptance: 51 discovery routes, core/canonical collection routes, redirect and route-boundary semantics; filter combinations; security smoke/headers; 30 media HTTP checks and three video range checks.
- [ ] Rendered browser visual review and genuine responsive screenshots (isolated browser timed out; do manually in Edge).
- [ ] Keyboard and focus restoration; browser console and network; video playback/poster; reduced-motion/data-saver; fresh Axe scan.
- [ ] All 30 media rights and applicable releases; all are still UNKNOWN.
- [ ] Independent backup and restore test for the 98 original media files.
- [ ] Release owner review and authorization. Phase 3A remains OPEN and commercial publication is NOT CLEARED.

See docs/phase17/phase17-acceptance-report.md and docs/phase17/visual/visual-acceptance-report.md.
## Phase 18 status (2026-12-12)

- [x] Phase 17 engineering/runtime results carried forward; current production build ID 1PE5NXO1j6dh0KgmznSt9.
- [ ] Current Edge page load, visual review and genuine screenshots; user must confirm http://localhost:3005 loads first.
- [ ] Keyboard/focus, manual accessibility, Axe, console/network and actual video playback.
- [ ] Independent media backup/restore and documentary rights for all 30 assets (all UNKNOWN).
- [ ] Field data and release-owner authorization.
- Phase 3A remains OPEN; commercial publication NOT CLEARED. See docs/phase18/phase18-final-acceptance-report.md.
