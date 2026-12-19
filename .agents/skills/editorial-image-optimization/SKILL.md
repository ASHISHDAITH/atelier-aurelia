---
name: editorial-image-optimization
description: Standardize untouched original archiving, WebP derivative generation, desktop/mobile focal crops, responsive sizes hints, alt-text accuracy, and placement matrix registration in Atelier Aurelia. Use after an image passes rights screening.
---

# Editorial Image Optimization

Convert individually cleared source photographs into responsive WebP derivatives without modifying originals or duplicating files into unrelated routes.

## Trigger & Inputs
Invoke ONLY for photographs already marked `APPROVED FOR EDITORIAL USE` with verified original SHA-256 under `public/media/free-editorial/originals/` (never touch `C:\jwellery\photo`).

## Processing Steps
1. **Original Preservation:** Copy untouched master file as `public/media/free-editorial/originals/pexels-<id>-original.<ext>` and record `original_sha256` + pixel dimensions.
2. **Derivative Export:** Generate compressed WebP (`public/media/free-editorial/fei-<nnnn>.webp`), keeping aspect ratio natural (`3:4`, `4:3`, or `16:10`), targeting visual crispness on retina viewports without over-sharpening facets. Record `derivative_sha256` and output dimensions.
3. **Crop & Focus Definition:** Set explicit `object-position` / focal-point metadata (`crop_desktop`, `crop_mobile`) in `lib/free-editorial-media.ts` so gems and clasps never sit at clipped container edges.
4. **Accessible Alt Text:** Write concise visual descriptions naming form and setting visible to the viewer, zero fabricated karat/carat claims or fake SKU names.
5. **Matrix & Coverage Sync:** Update `docs/media-handoff/free-editorial-image-register.csv` and `free-editorial-image-placement-matrix.csv`, regenerate reports with `node scripts/phase18f/build-phase18f9-reports.mjs`, and verify with `node scripts/phase18f/validate-image-coverage.mjs` (`>= 15` distinct originals rule unchanged).

## Output Format
- Registered asset record (`FEI ID | Derivative Path | Derivative SHA-256 | Crop Focus | Mapped Routes | Coverage Script Exit`).
