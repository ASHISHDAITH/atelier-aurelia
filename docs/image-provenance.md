# Atelier Aurelia — Image Provenance Ledger Index

Every public-facing photograph carries deterministic byte provenance:

1. **Cleveland Museum of Art `CC0 1.0` Open Access Batch (`OEI-0015`..`OEI-0120`):**
   - Retrieved via official CMA Open Access JSON API (`openaccess-api.clevelandart.org/api/artworks/?cc0=1`) with museum `accession` IDs recorded directly in each WebP caption citation (`Cleveland Museum of Art (Open Access CC0 · <accession>)`) and canonical `https://clevelandart.org/art/<accession>` source links.
   - Untouched JPG originals archived in `public/media/open-editorial/originals/cma-cc0-<accession>.jpg` alongside lossless-pipeline WebP (`quality: 86`, `max 1200px` wide) under `public/media/open-editorial/optimized/oei-0015.webp`..`oei-0120.webp` — both SHA-256 checksummed in [`docs/phase23/phase23-open-editorial-register.csv`](phase23/phase23-open-editorial-register.csv).
2. **Wikimedia Commons / Museum `CC0 1.0` (`OEI-0001`..`OEI-0014`):**
   - Pre-license archive & museum Open Access records verified via SHA-256 and visual screening in [`docs/phase23/phase23-open-editorial-register.csv`](phase23/phase23-open-editorial-register.csv).
3. **Cleared Pexels Stills (`FEI-0014`, `0015`, `0018`, `0022`, `0023`, `0026`, `0031`, `0033`, `0035`, `0038`, `0039`, `0040`):**
   - Canonical Pexels URLs, contributor attribution, original byte hashes, and focal coordinates in [`docs/media-handoff/free-editorial-image-register.csv`](media-handoff/free-editorial-image-register.csv).
4. **Master Recovery Photos (`98` files under `C:\jwellery\photo`):**
   - Protected outside Git; 100% untouched.
