# Phase 20 — Media Rights Reconciliation Report

**Date:** 2026-12-14  
**Repository / Branch:** `C:\jwellery\atelier-aurelia` (`feat/phase-4c-private-selection`)  
**Decision:** **NOT CLEARED FOR COMMERCIAL LAUNCH — RIGHTS GATES OPEN**

## 1. Executive Summary

Every media group across the workspace was audited against existing provenance registers, on-disk binaries, SHA-256 digests, embedded XMP/IPTC metadata, and visual content inspection. No asset was force-approved without documentary evidence, and no `C:\jwellery\photo` master file was altered.

| Inventory Group | Total | Approved (Editorial Only) | Approved (Historical CC0) | HOLD / Prototype-Only | Rejected / Excluded | UNKNOWN |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Registered Pexels `FEI-*` records | 41 | 12 | 0 | 7 (`FEI-0001`, `0010`–`0013`, `0028`, `0041`) | 22 | 0 |
| Unregistered Pexels-named originals | 8 | 0 | 0 | 7 (`HOLD`) | 1 (`pexels-37801576-original.jpeg` visual/source exclusion) | 0 |
| Met Open Access (`MET-*`) | 22 | 0 | 17 (`/collections/maison` only) | 0 | 5 (excluded in Phase 18F.9) | 0 |
| Application media register (`AA-*`) | 30 | 0 | 0 | 0 | 0 | 30 |
| Adobe Stock references | 7 | 0 | 0 | 7 (`HOLD`) | 0 | 0 |

## 2. Category-by-Category Findings

### A. 30 Existing `AA-*` Rights Records (`docs/media-rights-register.csv` & `docs/phase12/media-rights-master-register.csv`)
- **Integrity Verified:** 30/30 application files (`33,798,817` bytes) match their recorded SHA-256 hashes on disk.
- **Rights Status:** All **30 remain `UNKNOWN`** (`0 APPROVED`, `0 RESTRICTED`). Comprehensive repository and `C:\jwellery\recovery` search confirmed zero supplier invoices, creator declarations, model/property releases, trademark clearances, or generation-terms proof.
- **Owner Action Required:** Supply documentary per-asset evidence matching `docs/phase12/rights-holder-evidence-request.csv` (or retire unverified `AA-*` assets once cleared contemporary/custom photography replaces them).

### B. Eight Unregistered Pexels-Named Originals (`public/media/free-editorial/originals/`)
Full byte, hash, XMP/IPTC metadata, visual inspection, and indexed source-lookup findings are recorded in [`docs/phase20/unregistered-originals-audit.csv`](./unregistered-originals-audit.csv). All 8 remain **unused and unmapped** to any live UI route:
- **6 indexed Pexels matches pending official-download byte/hash verification (HTTP 403 restriction):**
  - `pexels-19525067-original.jpeg` (`4160x6240`, Sina Rezakhani) — visually clean dark box solitaire ring.
  - `pexels-23440790-original.jpeg` (`4000x6000`, Jerry E-Matthews / handle *The Demigod's Perspective*) — embedded XMP `dc:creator = THE DEMIGODS'PERSPECTIVE`, `dc:rights = TDP`; requires both download byte verification and written confirmation linking Jerry E-Matthews to TDP.
  - `pexels-7436111-original.jpeg` (`2848x4272`, Karen Laårk Boshoff) — clean twin-ring botanical still life.
  - `pexels-8105129-original.jpeg` (`3024x4032`, solod_sha) — sculptural gold-toned chains & shell earrings on porcelain plate.
  - `pexels-8145861-original.jpeg` (`3599x4799`, solod_sha) — minimalist rings on pebble/marble with droplets.
  - `pexels-8281514-original.jpeg` (`2848x4272`, Karen Laårk Boshoff) — silver-toned shell clip earrings on gauze.
- **1 visual & source exclusion (`REJECT`):** `pexels-37801576-original.jpeg` (`3001x3997`) depicts jewellery resting over an open printed book with legible Cyrillic text (third-party publication rights unverified) and returned no indexed Pexels match for ID `37801576`.
- **1 unindexed source (`HOLD`):** `pexels-19376180-original.jpeg` (`3648x5472`) returned no indexed Pexels page match for ID `19376180` and uses a red heart velvet box behind blurred bars; retained unused on `HOLD`.

### C. `FEI-0041` (`pexels-9429458-original.jpeg`) Attribution Conflict
- Embedded XMP and IPTC metadata (`dc:creator = anton pronin`, `dc:rights = pronin inc`, `xmpRights:Marked = True`) remain unchanged and preserved on disk alongside `public/media/free-editorial/optimized/fei-0041.webp`.
- Search against Pexels attribution (`cottonbro studio`) yielded no public verifiable documentary link between Anton Pronin / Pronin Inc. and cottonbro studio.
- **Disposition:** **`HOLD` maintained.** Excluded from approved placements and coverage counts until creator/rights-holder clarification is documented.

### D. Seven Adobe Stock References (`562397229`, `443896203`, `344981130`, `548631691`, `191639416`, `143191304`, `469822055`)
- `docs/media-handoff/adobe-stock-reconciliation.csv` remains unverified: no Adobe Stock License History capture, credit/invoice reconciliation, downloaded master binary, or release evidence has been supplied.
- **Disposition:** All 7 remain **`HOLD`**. Zero downloads, credit consumption, re-licensing attempts, or website mappings occurred.

### E. Approved Assets Integrity (`12 FEI-*` Contemporary + `17 MET-*` Historical)
- All **41/41** registered `FEI-*` originals and **18/18** WebP derivatives passed live SHA-256 verification.
- All **22/22** Met Open Access originals and **17/17** curated CC0 WebP derivatives passed live heritage integrity verification (`verify-open-access-heritage.mjs`) and remain strictly scoped to historical context on `/collections/maison`.
