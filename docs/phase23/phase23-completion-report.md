# Phase 23 — Contemporary Jewellery Media Acquisition & Rights Closure Report

- **Project:** Atelier Aurelia (*The House of Light*) — Creative Direction: *The Obsidian Maison*
- **Repository / Branch / HEAD:** `C:\jwellery\atelier-aurelia` / `feat/phase-4c-private-selection` / `0e8636159dd24e4b73ff32e73db4557116d5c78f`
- **Review Date:** `2026-12-14`
- **Build ID (Latest Production Build):** `I_qlPrCv0VSRLTEEWvKen` (`84` route entries)
- **Overall Commercial Launch Decision:** **NOT CLEARED — STRICT 15-PER-GROUP PEXELS COVERAGE GATE (`80` FINDINGS), UNRESOLVED `AA-*`/`FEI-0041`/ADOBE HOLDS, EMPTY PRODUCT CATALOGUE & OFF-MACHINE BACKUP REMAIN OPEN**

---

## 1. Source Research & Access Audit Across Legitimate Free Providers

| Provider | Query / Access Method | Observed Outcome | Compliance Action Taken |
| --- | --- | --- | --- |
| **Pexels** (`29609196`, `15684184`, `36160928` + Batch 1) | Direct HTTP check on canonical page (`pexels.com/photo/elegant-diamond-studded-earrings-on-display-29609196/`) | HTTP **`403 Forbidden`** (automated Cloudflare/anti-bot gate) | Stopped immediately; zero bypass attempts; `.cache/phase21-intake/` remains empty (`verify-phase21-intake.mjs` exit `0`). Preserved existing `PX-CAND-001..012` and exclusions (`32989027`, `9144528`, `17298629`, `10361482`, `36536669`). |
| **Unsplash** | Direct platform download endpoint | Previously recorded browser-verification challenge | Zero bypass attempted; skipped direct Unsplash scraping. |
| **StockSnap / Rawpixel** (via Openverse discovery API `api.openverse.org`) | `source=stocksnap,rawpixel&license=cc0` (`100+` indexed results) + canonical landing page verification (`stocksnap.io`, `rawpixel.com`) | Openverse index API returned `200 OK`; both StockSnap and Rawpixel canonical pages returned HTTP **`403 Forbidden`** when verifying official full-resolution downloads | Stopped cleanly; did NOT download thumbnail proxies without official canonical page access or full-res bytes. |
| **Wikimedia Commons** (`commons.wikimedia.org/w/api.php` + `upload.wikimedia.org`) | Official Wikimedia Commons API + `CC0 1.0` / `CC BY 4.0` full-resolution downloads into `.cache/phase23-open-intake/` | **`200 OK`** — `19` high-resolution jewellery still-life downloads retrieved with full byte/SHA-256 verification and inspected visually via `read_file` | Screened all `19` individually in [`phase23-wikimedia-screening-register.csv`](./phase23-wikimedia-screening-register.csv) → **`4` Approved (`OEI-0001`–`OEI-0004`, `CC0 1.0`)**, **`2` HOLD**, **`13` REJECT**. |

---

## 2. Newly Approved & Integrated Contemporary `CC0 1.0` Assets (`OEI-0001`–`OEI-0004`)

Recorded in [`phase23-open-editorial-register.csv`](./phase23-open-editorial-register.csv) and kept strictly separate from both Pexels `FEI-*` registers (`free-editorial-image-register.csv`) and historical Met archive `MET-*` objects (`/collections/maison`). Originals are preserved untouched under `public/media/open-editorial/originals/` and derivatives under `public/media/open-editorial/optimized/`:

| ID | Original File (`Orig SHA-256`) | Derivative WebP (`Opt SHA-256`, Dims) | Source Page & Contributor | Licence | Integrated Collections & Occasions |
| --- | --- | --- | --- | --- | --- |
| **`OEI-0001`** | `wm-cc0-pearl-2407275.jpg` (`5184×3456`, `2381E857...196A561C`) | `/media/open-editorial/optimized/oei-0001.webp` (`2200×1467`, `5C250623...B824EE6F`) | `https://commons.wikimedia.org/wiki/File:Pearl-2407275_1920.jpg` · `TheAnnAnn` | `CC0 1.0` | `/collections/{pearls,women,jewellery}`, `/discover/occasion/{wedding,evening-black-tie,special-gatherings,day-to-evening}` |
| **`OEI-0002`** | `wm-cc0-the-rings-artsyvibes.jpg` (`4600×3071`, `DE4E99E8...7A4D25E8`) | `/media/open-editorial/optimized/oei-0002.webp` (`2200×1469`, `81C831EC...CDC7BAE6`) | `https://commons.wikimedia.org/wiki/File:The_rings_(Unsplash).jpg` · `Artsy Vibes` | `CC0 1.0` | `/collections/{men,platinum,sapphire,precious-metals,jewellery}`, `/discover/occasion/{groom,engagement,wedding,everyday}` |
| **`OEI-0003`** | `wm-cc0-wedding-rings-pack.jpg` (`4368×2912`, `459D2FE5...49138357`) | `/media/open-editorial/optimized/oei-0003.webp` (`2200×1467`, `4CCBFA57...ECA2AB49`) | `https://commons.wikimedia.org/wiki/File:Wedding_rings_2017_(Unsplash).jpg` · `Melinda Pack` | `CC0 1.0` | `/collections/{precious-metals,women,jewellery}`, `/discover/occasion/{wedding,engagement,anniversary,bride}` |
| **`OEI-0004`** | `wm-cc0-twisted-wire-kelly.jpg` (`6016×4000`, `7156D946...CD960BB8`) | `/media/open-editorial/optimized/oei-0004.webp` (`2200×1463`, `76896C97...7E5F0FB`) | `https://commons.wikimedia.org/wiki/File:Twisted_wire_jewelry_(Unsplash).jpg` · `Michael Kelly` | `CC0 1.0` | `/collections/{high-jewellery,precious-metals,gifts,jewellery}`, `/discover/occasion/{evening-black-tie,personal-milestones,self-gifting}` |

All cards render with visual-only descriptions and explicit `CC0 Public Domain · <contributor>` attribution on [`app/collections/[slug]/page.tsx`](../../app/collections/[slug]/page.tsx) and `lib/free-editorial-media.ts`, asserting zero product SKU, metal purity, or gemstone certification claims.

---

## 3. Rights Reconciliation Decisions (Preserved Fail-Closed)

- **`FEI-0041` (`pexels-9429458-original.jpeg`):** Targeted web verification confirmed public editorial references (`wbn.co.nz`, `berlin.de`, `cherrydeck.com`) associating photographer **Anton Pronin** with the pseudonym/studio **cottonbro / Pronin Inc.** However, no official Pexels account confirmation or signed creator licence reconciliation statement exists proving `FEI-0041` is governed solely by the Pexels License rather than separate `Pronin Inc.` (`xmpRights:Marked = True`) restrictions. **Kept on `HOLD`; embedded XMP/IPTC metadata preserved untouched.**
- **8 Unregistered Pexels Originals:** Unchanged from [`docs/phase20/unregistered-originals-audit.csv`](../phase20/unregistered-originals-audit.csv) (`7 HOLD`, `1 visual/source REJECT pexels-37801576-original.jpeg`); none promoted without official Free-download byte confirmation.
- **30 `AA-*` Assets:** Zero new invoices, licences, or releases exist in repository or `C:\jwellery\recovery`; all **30 remain `UNKNOWN`**.
- **7 Adobe Stock IDs (`562397229`, `443896203`, `344981130`, `548631691`, `191639416`, `143191304`, `469822055`):** All **7 remain `HOLD`**; zero downloads, credit charges, or website placements.
- **Met Heritage (`MET-*`):** `17` curated CC0 objects remain strictly inside historical archive storytelling on `/collections/maison`.

---

## 4. Image Coverage Status (`validate-image-coverage.mjs` Unmodified)

- `scripts/phase18f/validate-image-coverage.mjs` retains its unmodified **`>= 15` distinct approved Pexels original** rule (`^pexels-<id>-original\.(?:jpeg|png)$`) and reports **`IMAGE COVERAGE BLOCKED (80 findings)`** (exit `1`):
  - `FEI-*` register: `41` records (`12` approved editorial, `7` HOLD/prototype, `22` rejected) across `36/67` Pexels placement rows + `17` Met historical placements.
  - Because `OEI-0001`–`OEI-0004` are verified Wikimedia `CC0` editorial stills rather than Pexels files, they are intentionally tracked in [`phase23-open-editorial-register.csv`](./phase23-open-editorial-register.csv) so website sections (`/collections/men`, `/collections/platinum`, `/collections/sapphire`, `/collections/pearls`, `/collections/precious-metals`, `/discover/occasion/groom`, etc.) gain clean verified imagery **without falsifying Pexels filenames or relaxing validator thresholds**.

---

## 5. Verification Results (Run Post-Final Edit)

| Check / Gate | Exit / Status | Observed Evidence |
| --- | --- | --- |
| `npm.cmd run lint` | **PASS (`0`)** | `0` errors, `0` warnings |
| `npm.cmd run typecheck` | **PASS (`0`)** | `tsc --noEmit` clean |
| `npm.cmd test` | **PASS (`0`)** | `39/39` unit tests passed |
| `npm.cmd run build` | **PASS (`0`)** | Next.js `16.4.6` Turbopack (`84` route entries, Build ID `I_qlPrCv0VSRLTEEWvKen`) |
| `git diff --check` | **PASS (`0`)** | Clean diff formatting |
| `node scripts/phase21/verify-phase21-intake.mjs` | **PASS (`0`)** | Intake folder empty (`0` unverified files staged) |
| `node scripts/phase18f/register-phase18f9-acquired-images.mjs --dry-run` | **PASS (`0`)** | Idempotence & duplicate asset/source/filename checks clean |
| `node scripts/phase18f/validate-image-coverage.mjs` | **BLOCKED (`1`)** | Strictly preserved `80` findings |
| `node scripts/phase18f/verify-maison-build.mjs` & `verify-open-access-heritage.mjs` | **PASS (`0`)** | `22/22` Met originals + `17` distinct CC0 placements verified on `/collections/maison` |
| `node scripts/security-smoke-test.mjs` (`http://127.0.0.1:3023`) | **PASS (`0`)** | Headers, 404s, `/collections/gifting` 308, XSS escaping, and image allowlist clean |
| **Headless Chrome CDP QA (`scratch/phase23-browser/qa-report.json`)** | **PASS (`0`)** | Checked `/` at `1920`, `1440`, `1280`, `919`, `390`, `360` + `/collections/{men,pearls,platinum,sapphire,precious-metals,maison}` and `/discover/occasion/groom`: `0px` horizontal overflow everywhere, `0` broken images, `0` console errors, `0` network errors; visually inspected `men-oei-1440.png`, `men-oei-390.png`, `pearls-oei-1440.png`, `precious-metals-oei-1440.png`, `groom-oei-1440.png`. |

---

## 6. Exact Remaining Owner Actions Before Phase 24–28

1. **Manual Priority Downloads for `.cache/phase21-intake/`:** Download untouched originals from interactive browser sessions (`pexels.com`, free licence check) and place in `.cache/phase21-intake/`:
   - `https://www.pexels.com/photo/elegant-diamond-studded-earrings-on-display-29609196/` → `pexels-29609196-original.jpeg`
   - `https://www.pexels.com/photo/close-up-of-a-sapphire-wedding-ring-15684184/` → `pexels-15684184-original.jpeg`
   - `https://www.pexels.com/photo/elegant-jewelry-display-with-necklace-and-earrings-36160928/` → `pexels-36160928-original.jpeg`
   Plus additional still-life images for Ruby, Sapphire, Platinum, Kids (still-life only), Men, and Occasions to satisfy `validate-image-coverage.mjs` (`15` per group).
2. **Rights Documentation (`AA-*`, `FEI-0041`, Adobe):** Supply documentary creator licences/invoices/model releases or retire held assets.
3. **Phase 24–26 Prerequisites:** Supply owner-signed SKU/pricing/hallmark/gemstone product catalogue data (`verifiedProducts`), attach an external backup volume/offsite target (`Phase 25`), and provide domain/hosting configuration (`Phase 26`).
