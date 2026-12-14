# Phase 27 — Media & Asset Verification Report

**Audit Script:** [`scripts/phase27/audit-media-assets.mjs`](file:///C:/jwellery/atelier-aurelia/scripts/phase27/audit-media-assets.mjs)

---

## 1. Local Referenced Asset Integrity

- **Referenced Local Assets (`app/`, `components/`, `lib/`):** **`51`** files verified (`0` missing, `0` zero-byte files, `0` rendered remote asset fetches).
- **Local Variable Font Files:**
  - `app/fonts/cormorant-garamond-latin-variable.woff2`: `37,776` bytes (`exists: true`)
  - `app/fonts/manrope-latin-variable.woff2`: `24,436` bytes (`exists: true`)
- **Largest Media Assets:** Local editorial MP4 loops (`1.55 MB`–`5.20 MB`, lazy/on-demand or desktop-only with `preload="metadata"`), plus WebP optimized editorial imagery (`<= 990 KB`) served through Next Image Optimizer.
- **Untouched Master Library (`C:\jwellery\photo`):** **`98`** original master files confirmed intact.

---

## 2. Preserved Media-Rights Separation & Fail-Closed Coverage Validator

- **Strict Coverage Validator (`node scripts/phase18f/validate-image-coverage.mjs`):** Exited **`1`** (`IMAGE COVERAGE BLOCKED`) with **`80` findings** preserved completely unmodified.
- **Historical Met CC0 Archive (`verify-maison-build.mjs`, `verify-open-access-heritage.mjs`):** `22/22` originals and `17` distinct curated CC0 placements verified exclusively inside `/collections/maison`.
- **Open-Editorial `CC0 1.0` (`OEI-0001`–`OEI-0004`):** Kept separate from Pexels coverage counts.
- **Held / Unknown Records Kept Unchanged:** `30` `AA-*` `UNKNOWN`, `7` Adobe Stock IDs (`HOLD`), `FEI-0041` (`HOLD`), and `8` unregistered Pexels originals (`7 HOLD`, `1 REJECT`).
