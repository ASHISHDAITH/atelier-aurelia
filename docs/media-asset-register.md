# Atelier Aurelia — Authoritative Media Asset Register

**Verified Approved Public Portfolio (`149` distinct editorial records across `3` isolated registries):**

1. **Open-Editorial `CC0 1.0` Public Domain Collection (`OEI-0001`..`OEI-0120` = `120` approved assets):**
   - **Authoritative Register:** [`docs/phase23/phase23-open-editorial-register.csv`](phase23/phase23-open-editorial-register.csv)
   - **Sources:**
     - `OEI-0001`..`OEI-0004`: Wikimedia Commons (`Pixabay pre-2019` / `Unsplash pre-June 2017` `CC0 1.0` archive)
     - `OEI-0005`..`OEI-0014`: Openverse / Rawpixel / Rijksmuseum / Art Institute of Chicago / Walters Art Museum / Cleveland Museum of Art (`CC0 1.0`)
     - `OEI-0015`..`OEI-0120` (`106` studio jewellery pieces): Cleveland Museum of Art Open Access API (`share_license_status = CC0`), originals verified by SHA-256 and saved under `public/media/open-editorial/originals/` + crisp WebP derivatives under `public/media/open-editorial/optimized/oei-0015.webp`..`oei-0120.webp`.
2. **Cleared Free-Editorial Pexels Collection (`FEI-*` = `12` approved, `1` HOLD `FEI-0041`, `5` prototype-only, `22` rejected):**
   - **Authoritative Register:** [`docs/media-handoff/free-editorial-image-register.csv`](media-handoff/free-editorial-image-register.csv)
   - Strict validator `scripts/phase18f/validate-image-coverage.mjs` stays intentionally unmodified (`80` Pexels coverage findings preserved until owner supplies native Pexels originals).
3. **Met Heritage Archive (`MET-*` = `17` approved CC0 historical pieces):**
   - **Authoritative Data:** `lib/met-heritage-data.json` & [`docs/media-handoff/open-access-heritage-image-register.csv`](media-handoff/open-access-heritage-image-register.csv) — isolated exclusively on `/collections/maison`.
4. **Legacy Phase 1/2 Assets (`AA-*` & `7` Adobe Stock):**
   - Reconciled in [`docs/phase29/media-disposition-register.csv`](phase29/media-disposition-register.csv) (`0` rendered `UNKNOWN`/`HOLD`/`REJECT`; `AA-0065` owner-attested hero MP4 preserved; `98` master photographs under `C:\jwellery\photo` untouched).
