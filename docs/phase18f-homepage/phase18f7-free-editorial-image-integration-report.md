# Phase 18F.7 — Free Editorial Image Integration

**Date:** 2026-12-13  
**Scope:** free stock image sourcing, one narrowly mapped editorial image, and acquisition records  
**Status:** PARTIAL — image-library and route-coverage goals remain open

## Work completed

- Reviewed the existing homepage, collection index, collection detail and discovery route rendering. The current route map contains 67 routes (homepage, 15 collection routes, and 51 discovery routes).
- Acquired and visually inspected nine Pexels free-download files. One was selected for a limited local visual-only prototype placement; eight were rejected and remain preserved in `public/media/free-editorial/originals/` for audit. Rejection reasons include severe exposure/cropping, visible monogram-like marks, and insufficient subject clarity. No rejected image has a production derivative or application mapping.
- Verified the selected Pexels page identifies the image as Free download and reviewed the official Pexels license. The license permits commercial use subject to its terms; it does not establish product facts or settle every third-party right. No person, visible logo or watermark appeared in the selected product-only image. The source, contributor, license URL, file dimensions and SHA-256 are recorded in the register.
- Added `FEI-0001` as a separate visual-media record outside the product catalogue. The source is a close ring study against a dark background. The image is placed only in the homepage Form in Focus image card and the High Jewellery collection hero as a local prototype. It does not identify the stone, metal purity, product, price or availability. The image is **not cleared for production publication** until the depicted design’s third-party rights are reviewed.
- Created a 2200 × 2200 WebP derivative with the already installed `sharp` package (133,790 bytes; SHA-256 `7B4D561280073988AC9C453F76EA46AB3B0F16324AAC89EFEEAF57FD9582738E`). Original JPEG remains unchanged. The image has a square crop and focal point 50% × 48% for desktop and mobile.
- Updated the placement matrix for all 67 routes. The remaining routes are explicitly unassigned where the inspected pool did not provide a safe, sufficiently clear match. This is not a claim of full image coverage.

## New files and changes

- `lib/free-editorial-media.ts` — separate free editorial media metadata.
- `scripts/phase18f/optimize-free-editorial.mjs` — reproducible WebP derivative command.
- `public/media/free-editorial/originals/` — nine preserved Pexels downloads; one selected, eight rejected.
- `public/media/free-editorial/optimized/fei-0001.webp` — selected 2200 × 2200 derivative.
- `docs/media-handoff/free-editorial-image-register.csv` — full acquisition, hash, rights and rejection log.
- `docs/media-handoff/free-editorial-image-placement-matrix.csv` — 67 route rows with exact placements or explicit no-match status.
- `components/home/editorial-home.tsx` and `app/collections/[slug]/page.tsx` — narrow image placements only.

## Rights and catalogue safeguards

- Source: Pexels image 16794265, contributor The Glorious Studio. Pexels page: <https://www.pexels.com/photo/ring-on-display-16794265/>. License: <https://www.pexels.com/license/>.
- Pexels attribution is not required by its license; contributor and source are retained for audit. Pexels terms also state that other rights may apply and responsibility for obtaining required third-party permission rests with the user. The ring design has not been independently authenticated, so this prototype placement is not publication clearance.
- The image remains editorial illustration only. The photographed ring is not represented as an Atelier Aurelia product. The stone and metal composition are not verified.
- The eight rejected files are marked REJECTED in the register; their retained originals are not referenced by the application.
- No old media record or rights status was modified. `verifiedProducts` remains empty. Adobe Stock items remain on HOLD; no paid media was used.

## Validation and evidence

- The selected original was visually inspected locally; no image was created or retouched. The only derivative is a resize/format conversion.
- Route-to-image matrix contains 67 routes. Only the homepage and High Jewellery detail route have a prototype image mapping; unmatched routes retain their previous art or empty-state behavior.
- No genuine Edge screenshots, desktop/mobile browser checks, runtime console/network checks, or browser interaction evidence were captured in this phase.

## Remaining work

- Source and verify a broader set of distinct, high-quality images for Women, Men, Kids, gifting, occasion routes and material collections. Avoid person/model rights questions and all unsupported gemstone/metal claims.
- Add responsive review evidence in a real browser. Confirm the desktop and mobile crops on the owner’s Edge session.
- Complete further legal review if a publication decision requires confirmation of depicted design rights beyond the platform license.
- Phase 3A, media release and commercial publication gates remain open.

## Automated verification

- `npm.cmd run lint` — passed.
- `npm.cmd run typecheck` — passed.
- `npm.cmd test` — passed, 39/39 tests.
- `npm.cmd run build` — passed with Next.js 16.4.6; 83 static/partial-prerender output entries; final build ID `uze6nddejG9hZ3fgTnEuM`.
- Asset integrity — prototype original and derivative exist; sharp reports WebP 2200 × 2200; derivative hash is recorded above; the register contains 9 acquired files (0 cleared for publication, 1 prototype selected with publication hold, 8 rejected); placement matrix contains 67 route rows with two prototype placements.
- `git diff --check` — passed; Git printed line-ending conversion notices for pre-existing dirty files, not whitespace errors.
