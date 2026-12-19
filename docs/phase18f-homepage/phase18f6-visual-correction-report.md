# Phase 18F.6 — Homepage Visual Correction Report

**Date:** 2026-12-13  
**Scope:** Homepage implementation and homepage-scoped styling  
**Status:** Implementation and automated checks passed; manual Edge acceptance blocked by local runtime isolation.

## Changes made

- Refined the homepage announcement strip and desktop masthead into a three-zone layout. The brand lockup is centered, primary destinations remain on the left, and search plus Selection count remain on the right. Navigation type, spacing, hover underline, focus appearance, and the search icon were adjusted. At tablet and mobile widths, the existing compact navigation is retained with the centered lockup.
- Changed the Form in Focus studies to a landscape editorial crop with calmer spacing and card alignment. The middle study now uses the existing mapped `AA-0019` image, which has a clearer jewellery focal point than the earlier soft source. The first image is positioned to retain more of the necklace at the right edge; the pendant remains centered in the third image.
- Replaced abstract placeholder artwork on the Jewellery, Silver, and Platinum destination cards with distinct existing mapped images: `AA-0025`, `AA-0019`, and `AA-0029`, respectively. These remain editorial references; the image assignments do not assert material, purity, product identity, or availability. Existing rights-review labels remain visible.
- Kept the existing homepage campaign film and poster mappings. Adjusted homepage-only cover crop, contrast, and sizing while preserving its existing playback component and controls.
- Added a homepage-only footer variant with clearer brand alignment, organized navigation groups, a visible divider and lower information row, and a Back to Top action. The separate Maison route, non-home footer markup, and non-home desktop mega-menu behavior are preserved.
- Preserved reduced-motion behavior and added homepage-specific focus/hover styling. No dependencies, media files, catalogue records, or rights statuses were changed.

## Automated verification

| Check | Result |
|---|---|
| `npm.cmd run lint` | Passed (exit 0) |
| `npm.cmd run typecheck` | Passed (exit 0) |
| `npm.cmd test` | Passed: 39 tests, 39 passed, 0 failed |
| `npm.cmd run build` | Passed (exit 0); Next.js 16.4.6 generated 83 static pages; final `.next/BUILD_ID` is `Ginuy5I-c7NoY6zfAIR5J` |
| Mapped local media existence check | Passed: 14 unique literal `/media/` paths in `lib/catalogue.ts`; 0 missing files |
| Homepage source image existence check | Passed: 7 referenced files checked; 0 missing files |
| `node scripts/phase17-route-data.mjs` | Passed (exit 0); emitted canonical discovery route data. Node emitted its existing module-type performance warning. |
| `git diff --check` | Passed (exit 0); Git emitted line-ending conversion notices for existing working-tree files. |

The final post-build TypeScript rerun passed after an earlier parallel invocation raced Next.js while it regenerated `.next/types`. The 39-test suite includes checks that the production verified-product catalogue remains empty and that rights-cleared media relationships are required for product imagery and video. No product or licensing data was altered by this task.

## Browser and screenshot evidence

Before evidence already present in `evidence/before/` was preserved. No after screenshots are recorded as completed.

The final build ID is `Ginuy5I-c7NoY6zfAIR5J`. A production start command for that build reported ready on `http://127.0.0.1:3008`; however, a separate shell could not observe a listener and `curl.exe --noproxy '*'` could not connect. Microsoft Edge also displayed `ERR_CONNECTION_TIMED_OUT` for the local URL. The Edge error page is not treated as an application screenshot. This execution environment therefore cannot provide the required genuine after screenshots or establish browser acceptance. The task-owned server sessions were stopped after the failed reachability probes.

| Requested evidence | Status |
|---|---|
| Desktop complete navbar and hero | Pending Edge access |
| Form in Focus and destination cards | Pending Edge access |
| Maison, Private Salon, complete footer and legal row | Pending Edge access |
| Mobile navbar, image sections, and footer | Pending Edge access |
| 1904×918, 1440×900, 768×1024, and 390×844 visual inspection | Pending manual browser review |
| Hover, keyboard focus, touch, reduced motion, overflow, image loading, and layout-shift review | Not established by automated checks |
| Console and network inspection | Pending browser review |
| Hero video playback in Edge | Pending browser review |

To complete acceptance, start the production server from the owner's Windows desktop so that Edge can reach it, then capture genuine desktop and mobile screenshots into `docs/phase18f-homepage/evidence/after/` and record the browser observations.

## Preserved open gates

- Phase 18F.6 visual acceptance remains open until genuine desktop and mobile Edge screenshots and observations are available.
- All media rights and release statuses remain as recorded (`UNKNOWN` where currently unknown); commercial publication clearance remains pending.
- Independent backup, private GitHub backup, and other release gates remain unchanged.
- No staging, commit, push, merge, or deployment was performed.
