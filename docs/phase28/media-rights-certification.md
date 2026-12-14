# Phase 28 — Gate C: Media Rights & Public Asset Clearance Certification

- **Gate Status:** **`BLOCKED — OWNER ACTION REQUIRED`**
- **Disposition Register:** [`docs/phase28/media-asset-disposition-register.csv`](file:///C:/jwellery/atelier-aurelia/docs/phase28/media-asset-disposition-register.csv)
- **Strict Pexels Coverage Validator (`scripts/phase18f/validate-image-coverage.mjs`):** **`exit 1` — `80` unresolved coverage findings** (preserved unmodified; 15-image per-group minimum enforced)

## 1. Reconciled Register Totals (`107` Tracked Assets + Wikimedia Screenings)

Every asset group from existing registers was reconciled directly against source CSVs and rendered references in [`app/`](file:///C:/jwellery/atelier-aurelia/app), [`components/`](file:///C:/jwellery/atelier-aurelia/components), and [`lib/`](file:///C:/jwellery/atelier-aurelia/lib):

| Source Register / Asset Group | Total Records | `APPROVED` | `HOLD` | `UNKNOWN` | `REJECT` | Rendered on Public Site (`true`) | Disposition Basis |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Legacy `AA-*`** (`media-rights-master-register.csv`) | `30` | `0` | `0` | `30` | `0` | **`29`** (`AA-0038` unused) | Zero creator/licence/release documentation in repo or recovery |
| **Pexels `FEI-*`** (`free-editorial-image-register.csv`) | `41` | `12` | `7` | `0` | `22` | **`17`** (`12` `APPROVED` + `5` `HOLD`) | `12` editorial-only `APPROVED`; `FEI-0001` & `FEI-0010`–`0013` prototype `HOLD` rendered with review-pending badges; `FEI-0028` & `FEI-0041` (`HOLD`, unrendered); zero `REJECT` rendered |
| **Wikimedia Open Editorial `OEI-*`** (`phase23-open-editorial-register.csv`) | `4` | `4` | `0` | `0` | `0` | **`4`** | `CC0 1.0` studio stills; kept strictly separate from Pexels quota |
| **Met Museum Heritage `MET-*`** (`open-access-heritage-image-register.csv`) | `17` | `17` | `0` | `0` | `0` | **`17`** (`/collections/maison` only) | `CC0` historical objects only; strictly excluded from contemporary catalogue/coverage |
| **Adobe Stock Held IDs** (`adobe-stock-reconciliation.csv`) | `7` | `0` | `7` | `0` | `0` | `0` | Unverified billing/licence-history records (`562397229`, `443896203`, `344981130`, `548631691`, `191639416`, `143191304`, `469822055`) |
| **Unregistered Pexels Originals** (`unregistered-originals-audit.csv`) | `8` | `0` | `7` | `0` | `1` | `0` | Unverified canonical download bytes / attribution (`pexels-37801576` rejected) |
| **TOTAL RECONCILED** | **`107`** | **`33`** | **`21`** | **`30`** | **`23`** | **`67`** *(incl. 29 `UNKNOWN` + 5 `HOLD`)* | Commercial media rights **NOT CLEARED** |

*(Additional Phase 23 pre-screen candidates in `.cache/phase23-open-intake/` recorded in `phase23-wikimedia-screening-register.csv`: `2` HOLD, `13` REJECT never moved to `public/`.)*

## 2. Specific Unresolved Rights Blockers

1. **`30` `AA-*` Assets (`29` currently rendered on `/`, hero videos, collection cards, `/collections/maison` interior):** No invoice, creator contract, AI generation proof, model release (`AA-0031`, `AA-0054`, `AA-0065`), or property/venue release (`AA-0057`) exists. Must either receive valid commercial documentation or be replaced with cleared photography before launch.
2. **Prototype-Held `FEI-0001`, `FEI-0010`–`FEI-0013` rendered on `/` (`GenerationEdit` & Expressions):** Marked prototype-only pending depicted design/IP review. `FEI-0041` (`pexels-9429458`, *Anton Pronin / Pronin Inc.* XMP vs *cottonbro studio* Pexels conflict) remains `HOLD` and **unrendered**. `FEI-0028` remains `HOLD` and unrendered.
3. **`80` Strict Coverage Findings (`validate-image-coverage.mjs` exit `1`):** Automated intake into `.cache/phase21-intake/` remains blocked by Pexels HTTP `403 Forbidden`; manual owner browser downloads (`29609196`, `15684184`, `36160928` + under-target categories including Men `0/15`, Boys `0/15`, Women `0/15` Pexels wearer-specific / `12/15` `/collections/women`, Girls `0/15`, Ruby `0/15`, Sapphire `0/15`, Platinum `0/15`) are required.
4. **`98` Master Photographs (`C:\jwellery\photo`):** Verified **untouched** (`98` files). Zero files modified or removed.
