# Phase 4A — Performance Engineering Report

Date: 2026-11-24
Branch: `feat/phase-4a-performance`
Baseline: `42b6ce1 Correct Gift mobile editorial presentation`
Final source: baseline plus the six source files listed below; no media bytes or package dependencies changed.

## Environment and method

| Item | Value |
|---|---|
| Host | Windows 11, build 26300; Node.js 26.13.1; npm 11.20.0 |
| Application | Next.js 16.4.6, React 19, App Router, Turbopack |
| Browser runner | Chrome for Testing / HeadlessChrome 158; Lighthouse 13.6.0 |
| Build | Production build, `npm.cmd run build`; both baseline and final were built in a clean archive checkout of the baseline commit with the package lockfile. |
| Audit profiles | Lighthouse performance category only; desktop preset and simulated mobile; same host, browser, network, server configuration and audit flags for each phase. |
| Repetitions | Three audits per route and profile; tables show per-metric medians, rounded to milliseconds (CLS to three decimals). |
| Routes | `/`, `/collections/gifts`, `/collections/women`, `/collections/high-jewellery`, `/search` |

Each report used Lighthouse's simulated throttling (`--throttling-method=simulate`), desktop preset or mobile form factor, against the production server on `127.0.0.1:3005`. Baseline source was exported from clean commit `42b6ce1`; final source used the same files plus this phase's implementation. The 30 reports per phase and the before/after Turbopack analyzer exports are preserved under `docs/performance/evidence/` as compressed tar archives.

Lighthouse is a synthetic lab measurement. Its score, TBT, and media-byte totals varied across runs on this host; TBT and score changes are not used alone to claim an improvement. These audits do not provide field Core Web Vitals or INP. There were no failed network requests in the saved final audit reports. No third-party requests were observed.

## Baseline and final lab metrics

Times are milliseconds. LCP target for a good field experience is at or below 2,500 ms; this lab target is a useful diagnostic, not field proof.

| Profile | Route | Phase | Score | FCP | LCP | CLS | TBT | Speed Index |
|---|---|---|---:|---:|---:|---:|---:|---:|
| Desktop | Home | Baseline | 100 | 285 | 669 | 0.000 | 28 | 730 |
| Desktop | Home | Final | 99 | 268 | 738 | 0.000 | 72 | 823 |
| Desktop | Gifts | Baseline | 98 | 336 | 910 | 0.000 | 69 | 597 |
| Desktop | Gifts | Final | 99 | 398 | 821 | 0.000 | 90 | 733 |
| Desktop | Women | Baseline | 98 | 338 | 1,001 | 0.000 | 77 | 493 |
| Desktop | Women | Final | 99 | 359 | 829 | 0.000 | 82 | 577 |
| Desktop | High Jewellery | Baseline | 97 | 352 | 1,153 | 0.000 | 78 | 537 |
| Desktop | High Jewellery | Final | 100 | 345 | 763 | 0.000 | 40 | 575 |
| Desktop | Search | Baseline | 100 | 274 | 274 | 0.000 | 63 | 313 |
| Desktop | Search | Final | 99 | 310 | 312 | 0.000 | 86 | 392 |
| Simulated mobile | Home | Baseline | 81 | 868 | 2,831 | 0.000 | 565 | 1,007 |
| Simulated mobile | Home | Final | 90 | 774 | 2,800 | 0.000 | 272 | 790 |
| Simulated mobile | Gifts | Baseline | 85 | 1,035 | 3,800 | 0.000 | 225 | 1,035 |
| Simulated mobile | Gifts | Final | 77 | 1,171 | 3,239 | 0.000 | 601 | 1,301 |
| Simulated mobile | Women | Baseline | 70 | 1,053 | 4,368 | 0.000 | 593 | 1,214 |
| Simulated mobile | Women | Final | 85 | 962 | 2,013 | 0.000 | 586 | 1,242 |
| Simulated mobile | High Jewellery | Baseline | 80 | 926 | 5,051 | 0.000 | 159 | 926 |
| Simulated mobile | High Jewellery | Final | 82 | 1,128 | 3,152 | 0.000 | 448 | 1,168 |
| Simulated mobile | Search | Baseline | 99 | 930 | 930 | 0.000 | 122 | 930 |
| Simulated mobile | Search | Final | 85 | 994 | 994 | 0.000 | 581 | 994 |

Mobile LCP improved in three collection routes and home, but home (2,800 ms), Gifts (3,239 ms), and High Jewellery (3,152 ms) still exceed the 2,500 ms diagnostic target. Mobile scores and TBT worsened in some final medians despite smaller image transfers, showing material host/runtime variability. The source changes do not affect Search, so its score/TBT drift is also evidence of lab noise. CLS was 0.000 in all ten baseline and ten final medians.

## Resource transfer and route findings

The following medians are KB transferred per initial page load. “Media” includes the single desktop autoplay hero's observed range requests; it is timing dependent and not a stable full-file comparison.

| Profile | Route | Requests B→F | Document B→F | JS B→F | CSS B→F | Images B→F | Media B→F |
|---|---|---:|---:|---:|---:|---:|---:|
| Desktop | Home | 31→30 | 8.6→8.6 | 151.0→151.5 | 10.3→10.3 | 479.6→74.5 | 1,981.7→2,521.3 |
| Desktop | Gifts | 27→25 | 21.5→21.4 | 151.0→151.0 | 10.3→10.3 | 237.0→60.3 | 0→0 |
| Desktop | Women | 29→28 | 19.8→19.8 | 151.0→151.0 | 10.3→10.3 | 549.5→144.4 | 0→0 |
| Desktop | High Jewellery | 27→25 | 19.3→19.4 | 151.0→151.0 | 10.3→10.3 | 697.9→154.7 | 0→0 |
| Desktop | Search | 22→22 | 16.0→16.0 | 151.0→151.0 | 10.3→10.3 | 0→0 | 0→0 |
| Simulated mobile | Home | 18→18 | 8.6→8.6 | 146.4→146.4 | 10.3→10.3 | 30.6→30.6 | 0→0 |
| Simulated mobile | Gifts | 22→20 | 21.5→21.4 | 149.8→149.8 | 10.3→10.3 | 188.8→24.0 | 0→0 |
| Simulated mobile | Women | 24→23 | 19.8→19.8 | 149.8→149.8 | 10.3→10.3 | 493.6→46.7 | 0→0 |
| Simulated mobile | High Jewellery | 23→22 | 19.3→19.4 | 149.8→149.8 | 10.3→10.3 | 599.8→49.6 | 0→0 |
| Simulated mobile | Search | 16→16 | 16.0→16.0 | 147.6→147.5 | 10.3→10.3 | 0→0 | 0→0 |

Initial local fonts measured approximately 61.3 KB per audit and were unchanged. The final home hero uses a 46,671-byte optimized Next image as the single static image layer. Baseline requested that image plus a 414,813-byte raw native video poster; removing the duplicate native poster path reduced desktop home image transfer by about 84.5%. The desktop hero film remains active by design and its observed transferred bytes varied between audits, so that media increase in the median is not represented as a regression or a gain.

On mobile, the collection card grid renders two columns, but its previous image `sizes` told Next those cards were 88vw wide. Setting that breakpoint to 46vw selected smaller responsive derivatives. Measured collection image bytes fell 87% for Gifts, 91% for Women, and 92% for High Jewellery. Desktop collection image transfer fell approximately 75–78%. These figures reflect the complete route request set, not only a single hero image.

## Bundle, image, video, CSS, and delivery review

The Next 16.4.6 Turbopack analyzer exported baseline and final dependency/module graphs for nine routes. It is experimental; its module `compressed_size` values are analyzer estimates and must not be summed across routes because shared modules recur. Largest first-party client modules reported include DesktopNavigation (6.7 KB estimated compressed), MobileNavigation (3.7 KB), site-config (2.0 KB), catalogue (1.4 KB), and QuickDossier (1.4 KB). The measured Lighthouse JS transfer remained effectively unchanged (about 151 KB desktop and 146–150 KB mobile). No added client bundle was justified by the measured issue, so client boundaries and feature behavior were left intact.

Images use Next's optimizer and responsive `sizes`. Only the page's single collection hero is preloaded at high fetch priority; the Gift `<picture>` uses high fetch priority for its art-directed current source. Below-fold collection images stay lazy. No source media was re-encoded or modified. Product image delivery and asset mappings remain unchanged.

AA-0065 remains the only autoplaying video, on desktop, muted and inline, with existing in-view, reduced-motion, and data-saver conditions. Mobile has no hero video transfer. Editorial videos continue to use native controls and `preload="none"`. Their separate Next `<Image>` poster stays in place; the duplicate native `poster` request was removed so offscreen raw poster files are not fetched eagerly. The Gift sequence IDs, order, and distinct poster mappings are unchanged and covered by automated tests. No non-hero video transfer occurred in the saved route audits.

CSS remained approximately 10.3 KB transferred; local font files remained approximately 61.3 KB. No external font request or third-party request occurred. Production HEAD checks returned 200 for `/`, the local font, a Next-optimized image, and the hero MP4. Observed cache headers: HTML `s-maxage=31536000`; local immutable font `public, max-age=31536000, immutable`; optimized image `public, must-revalidate, max-age=14400`; MP4 `public, max-age=0`. These are current local production-server headers; no new CDN or caching configuration was added.

## Implementations and budgets

| Budget / check | Baseline | Final | Target / result |
|---|---:|---:|---|
| Mobile collection image bytes | Gifts 188.8 KB; Women 493.6 KB; High Jewellery 599.8 KB | 24.0 / 46.7 / 49.6 KB | Keep responsive initial image selection right-sized; pass in the three audited collection routes. |
| Desktop collection image bytes | Gifts 237.0 KB; Women 549.5 KB; High Jewellery 697.9 KB | 60.3 / 144.4 / 154.7 KB | Right-sized images with no visible quality reduction asserted; transfer reductions measured. |
| Desktop home image bytes | 479.6 KB | 74.5 KB | Avoid duplicate raw poster transfer; pass. |
| JS per route | 151 KB desktop; 146–150 KB mobile | 151 KB desktop; 146–150 KB mobile | No increase attributable to implementation; unchanged. |
| CSS per route | 10.3 KB | 10.3 KB | No growth; pass. |
| Unexpected third-party requests | 0 | 0 | 0; pass. |
| Non-hero video before play | 0 KB in audited routes | 0 KB | 0; pass. |
| CLS | 0.000 on tested medians | 0.000 | ≤0.1; lab pass. |
| Mobile LCP | 2,831–5,051 ms | 2,013–3,239 ms | ≤2,500 ms diagnostic; Women passes, home/Gifts/High Jewellery remain exceptions. |
| Desktop hero video | Median 1,981.7 KB transferred | Median 2,521.3 KB transferred | One visible desktop autoplay hero is the explicit media exception; range/timing varies. Reassess only with repeatable full-transfer evidence. |
| Field INP | Not available | Not available | ≤200 ms field target; no field-data claim. |

## Verification and limitations

In the clean archive checkout with the final six changed source files:

- `npm.cmd run lint` — passed.
- `npm.cmd run typecheck` — passed.
- `npm.cmd test` — 13 passed, 0 failed.
- `npm.cmd run build` — passed; Next generated all 25 static pages and route outputs.
- Lighthouse — 30 baseline and 30 final route/profile audits saved; no failed network requests in final reports.
- Production route and asset HEAD smoke checks — 200 for home, local font, optimized image, and hero MP4.
- Turbopack analyzer — baseline and final nine-route exports saved. This experimental tool provides a module graph and estimates, not a replacement for measured browser transfer sizes.

The primary worktree's existing `node_modules` could not be replaced because `npm.cmd ci` failed with Windows `EPERM` unlinking `node_modules/@next/swc-win32-x64-msvc/next-swc.win32-x64-msvc.node`. To avoid changing or deleting that locked file, checks and audits ran in a clean archive checkout of the same baseline revision and final source. The primary repository's package manifest and lockfile were not changed.

No manual visual sign-off or screenshots were performed in this phase. Phase 3A's desktop/mobile browser inspection, genuine screenshots, keyboard/focus, browser console, and real-browser video playback remain pending. Media rights and applicable releases remain UNKNOWN for all 27 application media files. The independent original-media backup remains pending. Phase 3A is not closed, and Phase 4B/4C/4D work has not started.
