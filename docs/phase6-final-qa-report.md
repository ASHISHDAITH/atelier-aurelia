# Phase 6 — Final QA Report

- **As of:** 2026-11-25
- **Project:** Atelier Aurelia — The House of Light
- **Repository:** `C:\jwellery\atelier-aurelia`

## Decision

- **Engineering QA:** Complete for the current local production build, with the limits below recorded.
- **Phase 3A publication close-out:** Still open. Media rights/releases and the independent original-media backup are not cleared.
- **Commercial launch:** **NOT CLEARED.** Do not publish the current media commercially.
- **Deferred work:** Phase 4D, Phase 5, accounts, checkout, backend, deployment and public release were not started.

The product catalogue remains empty (`verifiedProducts` has no production records). No product, SKU, price, availability, gem grade, purity, certification or service claim was invented.

## Starting state and scope

- Branch: `feat/phase-4c-private-selection`
- HEAD: `0e86361 feat: add private selection tray and product comparison`
- Initial working tree: clean.
- Existing `origin` remote and local tracking ref were inspected. No fetch, push, merge, rebase, reset, branch change or commit was made during Phase 6.
- No change was made to `C:\jwellery\photo`, `C:\jwellery\recovery`, or any app media file.
- The main project checkout had no usable dependency installation. Checks therefore ran in `C:\jwellery\phase4a-baseline`, a temporary QA source checkout synchronized byte-for-byte with the 105 tracked project files before this work. It is an engineering test copy, not a media backup. The final stylesheet used for checks was synchronized from the project checkout.

## Engineering checks

| Check | Actual result |
|---|---|
| `npm.cmd run lint` | Passed. |
| `npm.cmd run typecheck` | Passed. |
| `npm.cmd test` | **35 passed, 0 failed.** Tests cover validation, discovery/search/facets/sort, routes, media gating, navigation groups, selection persistence/limits and comparison facts. |
| `npm.cmd run build` | Passed. Next.js generated all 27 static/prerender outputs; no build warning or missing local font warning appeared. |
| `npm.cmd run security:smoke` | Passed: route handling, security headers, report-only CSP, escaped/bounded search, image optimizer allowlist and local media checks. |
| Production HTTP routes | **20 expected page routes returned 200**; unknown collection and product routes returned 404. |
| Public media | All **30** files under `public/media` returned HTTP 200 to `HEAD`; static source scan found 30 `/media/` references and no missing local targets. |
| Source / secrets | No tracked `photo/`, `recovery/` or `.env` paths; no high-confidence credential-pattern hits; no production source-map files. |
| Local fonts | Cormorant Garamond and Manrope load with `next/font/local`; no `next/font/google` import is present. Both font files and OFL license/attribution remain in the repository. |
| Dependency tree | `npm ls --all --parseable` previously returned 367 package entries successfully in the synchronized QA checkout. |
| Fresh npm vulnerability audit | **Unavailable:** `npm audit` and `npm audit --omit=dev` could not resolve `registry.npmjs.org` (`ENOTFOUND`). The 2026-11-24 zero-advisory result is historical and is not treated as a current audit. |

The Phase 4B response policy remains report-only CSP. HSTS is absent pending a configured, verified HTTPS deployment. This review is not a penetration test.

## Browser, route and responsive review

Microsoft Edge headless was run against the built production server using DevTools viewport emulation. The captures are genuine browser screenshots at the exact CSS viewport sizes listed in their filenames. Each is a viewport screenshot, not a fabricated or composited image.

Reviewed routes: home, collections index, Gifts, Women, High Jewellery, Search, Selection and Comparison. Reviewed layout widths: **320, 360, 375, 390, 414, 430, 768, 1280, 1440 and 1920 CSS pixels**. The tested mobile route/viewport combinations reported `scrollWidth` equal to the viewport; no horizontal overflow was found. Desktop screenshots were visually reviewed for composition, navigation, image framing, type and section spacing.

Screenshot evidence:

- [Home — desktop 1440×900](phase6/evidence/screenshots/home-desktop-1440x900.png)
- [Home — mobile 390×844](phase6/evidence/screenshots/home-mobile-390x844.png)
- [Collections — desktop 1440×900](phase6/evidence/screenshots/collections-desktop-1440x900.png)
- [Gifts — desktop 1440×900](phase6/evidence/screenshots/gifts-desktop-1440x900.png)
- [Gifts — mobile 360×800](phase6/evidence/screenshots/gifts-mobile-360x800.png)
- [Gifts — mobile 390×844](phase6/evidence/screenshots/gifts-mobile-390x844.png)
- [Gifts — mobile 430×932](phase6/evidence/screenshots/gifts-mobile-430x932.png)
- [Gifts — tablet 768×1024](phase6/evidence/screenshots/gifts-tablet-768x1024.png)
- [Gifts — laptop 1280×800](phase6/evidence/screenshots/gifts-laptop-1280x800.png)
- [Gifts — large desktop 1920×1080](phase6/evidence/screenshots/gifts-large-desktop-1920x1080.png)
- [Women — desktop 1440×900](phase6/evidence/screenshots/women-desktop-1440x900.png)
- [High Jewellery — desktop 1440×900](phase6/evidence/screenshots/high-jewellery-desktop-1440x900.png)
- [Search — mobile 390×844](phase6/evidence/screenshots/search-mobile-390x844.png)
- [Selection — mobile 390×844](phase6/evidence/screenshots/selection-mobile-390x844.png)
- [Comparison — desktop 1440×900](phase6/evidence/screenshots/comparison-desktop-1440x900.png)
- [Comparison — mobile 390×844](phase6/evidence/screenshots/comparison-mobile-390x844.png)

The first CLI-only screenshot attempt used a mismatched CSS viewport and was discarded from the evidence set. Final captures set and verify the CSS viewport through Edge DevTools.

### Interaction and accessibility

- Desktop: Tab focused the visible skip link; Enter moved focus to `main#main-content`.
- Mobile: the skip link was visible on keyboard focus. Tab reached the menu trigger; Enter opened the native dialog and focused its first link. Escape closed it and restored focus to the trigger.
- Search, discovery filter composition, sorting, query limits, product resolution, selection storage validation and the six-item limit are covered by the 35 passing automated tests. Since the production catalogue is empty, populated-product and populated-comparison UI cannot be reviewed without inventing data.
- `axe-core` ran WCAG 2 A/AA, 2.1 AA and 2.2 AA rules on eight desktop routes, five mobile routes, and the open mobile menu. A serious contrast failure was found on the initial scan. Text on light surfaces was darkened to accessible warm-brown/bronze variants; the champagne accent remains on dark sections and decorative elements. The follow-up scans reported **zero violations** in all 14 tested page/viewport/menu states.
- Axe also reported incomplete checks requiring human judgment. Automated results are not a WCAG conformance certification; keep manual review of context-dependent checks on the release checklist.
- Edge reported zero runtime exceptions and zero non-abort failed requests during the final route/screenshot sequence. Four `ERR_ABORTED` events in an earlier run occurred as pages were deliberately navigated away from; they were not persistent resource failures.

No full WCAG compliance claim is made.

### Video behavior

- AA-0065 on the desktop homepage played muted and inline (`readyState=4`, advancing playback time). With `prefers-reduced-motion: reduce`, the hero video was not mounted and the static poster remained visible. The source checks the browser data-saver preference; data-saver emulation was not independently exercised.
- AA-0098 and AA-0003 on the Gifts page were paused with `preload="none"` and `readyState=0` before activation. After user-gesture playback in Edge at mobile width, both advanced and reached `readyState=4`; durations were 8.0 s and approximately 8.25 s. Their source IDs, sequence and distinct local poster mappings are preserved and covered by tests.
- Native video controls remain in place. Network-failure poster fallback and AA-0065 loop-seam acceptability still need owner judgment.

## Security and performance

### Security

- `security:smoke` and route/media checks passed against the final production build.
- Security headers include `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, the existing permissions/referrer controls, and `Content-Security-Policy-Report-Only`. The image optimizer remains restricted to `/media/**`; invalid collection and unpublished product routes return 404.
- Search input is length-bounded and escaped. No secret files or original recovery directories are tracked.
- Fresh `npm audit` results remain unknown because the registry could not be resolved. Retry when DNS/network access is available.

### Performance

Three uncapped local Edge runs against loopback `/` recorded these medians:

| Local lab measure | Median |
|---|---:|
| Response start / TTFB | 6.4 ms |
| DOMContentLoaded | 66.4 ms |
| Load event | 96.8 ms |
| Largest Contentful Paint observer | 96 ms |
| Cumulative Layout Shift observer | 0.000 |
| Transferred page resources | 337,503 bytes |
| JavaScript transfer | 161,602 bytes |
| Hero video initial transfer | 21,821 bytes |

These are unthrottled local lab timings and are not field Core Web Vitals, Lighthouse scores or production forecasts. Field INP and RUM data are unavailable. No Lighthouse binary was installed in the QA checkout. The desktop hero requested only its small initial video metadata/chunk during this local observation; the Gifts films did not load before activation.

## Media rights, backup and launch gate

- The current rights register contains **30 rows**, all `UNKNOWN — do not publish commercially pending review.` The previous 27-file application set plus three derivatives (AA-0099 mobile crop, AA-0100 AA-0098 poster and AA-0101 AA-0003 poster) account for the current count. Historical reports retain their original 27 count; this report does not rewrite those records.
- Creator/generation records, rights holders, licence evidence, commercial scope, brand/logo clearance, applicable model/property releases and product-fact substantiation remain unverified. No asset is approved for commercial use.
- The recovered original set remains 98 files / 123,835,703 bytes (about 118.1 MiB) per the prior inventory. No independent physical backup or restore test has been performed. No same-drive backup was made, and originals remain untouched.
- `verifiedProducts` is still empty. Editorial imagery is not treated as a product record.
- `origin` is configured and the current local branch has an `origin/feat/phase-4c-private-selection` tracking ref at the same recorded commit. No live remote verification or remote Git operation was performed for this QA.

**Launch decision: NOT CLEARED.** The source is an engineering-reviewed local release candidate only. Keep it private until written rights/releases are reviewed for all 30 registered assets and an independent checksum-verified media backup (with a restore test) is completed. Also rerun the dependency audit when the npm registry is reachable.

## Changes made and open items

- Corrected text contrast on light surfaces without changing the design hierarchy, layout, image/video mapping or media files.
- Added this report, the launch checklist, a dated quality-gate update and the genuine Edge screenshot evidence.
- No unresolved P0/P1 engineering defect was found in the tested routes and flows. Open publication/security evidence items are listed in `launch-readiness-checklist.md`.

