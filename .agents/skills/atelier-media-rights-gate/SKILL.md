---
name: atelier-media-rights-gate
description: Fail-closed media provenance, rights screening, Phase 21 intake verification, catalogue safety, and image coverage workflow for Atelier Aurelia. Always invoke before adding images, updating CSV registers, or changing catalogue data.
---

# Atelier Aurelia — Media Rights & Catalogue Safety Gate

Enforce every fail-closed provenance, media-rights, and catalogue boundary across this repository.

## Core Non-Negotiable Rules
1. **Verified Catalogue (`lib/catalogue.ts` & `lib/security-config.ts`):** `verifiedProducts` and `publishedProductSlugs` stay `[]` unless owner-supplied SKU, metal/hallmark, gemstone, pricing, and rights-cleared photography exist. Never invent products, prices, carat weights, or metal purities.
2. **Master Library Protection:** Never edit, overwrite, or move `C:\jwellery\photo`.
3. **Separate Evidence Lanes:**
   - **Temporary `AA-*` (`30` assets):** Keep `UNKNOWN` unless documentary licences, invoices, and releases are reviewed.
   - **Adobe Stock (`7` IDs: `562397229`, `443896203`, `344981130`, `548631691`, `191639416`, `143191304`, `469822055`):** Keep `HOLD`; never download, purchase, or map without explicit owner authorization and billing reconciliation.
   - **Met Open Access (`MET-*`):** Historical CC0 archive context on `/collections/maison` only; never represent as contemporary Atelier Aurelia merchandise.
   - **Contemporary Pexels (`FEI-*`):** Accept only individual official Free-download originals verified byte-for-byte (`pexels-<id>-original.(jpeg|png)` -> `fei-####.webp`). Keep `FEI-0041` (`Anton Pronin / Pronin Inc.` conflict) and unverified originals on `HOLD`.

## Phase 21 Intake Verification Sequence
1. Stage newly downloaded originals in gitignored `.cache/phase21-intake/`.
2. Run `node scripts/phase21/verify-phase21-intake.mjs` to check bytes, SHA-256 hashes, dimensions, EXIF/IPTC/XMP metadata, and collisions against `public/media/free-editorial/originals/` and `docs/phase21/phase21-candidate-register.csv`.
3. Visually inspect each full-resolution candidate for third-party trademarks, watermarks, visible text, identifiable faces without model release, or off-brand clutter.
4. Only after visual & metadata clearance: copy approved originals to `public/media/free-editorial/originals/`, generate WebPs, update `docs/media-handoff/free-editorial-image-register.csv` + `free-editorial-image-placement-matrix.csv` + `lib/free-editorial-media.ts`, and run:
   - `node scripts/phase18f/build-phase18f9-reports.mjs`
   - `node scripts/phase18f/validate-image-coverage.mjs` (never lower the `15` distinct image threshold).
   - `node scripts/phase18f/verify-maison-build.mjs` and `node scripts/phase18f/verify-open-access-heritage.mjs`.
