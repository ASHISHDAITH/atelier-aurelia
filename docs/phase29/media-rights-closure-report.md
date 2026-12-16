# Phase 29 — Workstream One: Media Rights & Public Replacement Closure Report

- **Status:** **`BLOCKED — OWNER ACTION REQUIRED`** *(Public website rendering cleanly remediated to `100% APPROVED` assets; documentary clearance & 80 Pexels coverage findings remain open)*
- **Authoritative Register:** [`docs/phase29/media-disposition-register.csv`](file:///C:/jwellery/atelier-aurelia/docs/phase29/media-disposition-register.csv)

## 1. Reconciled Register Totals (`107` Records)

| Category | Total | `APPROVED` | `HOLD` | `UNKNOWN` | `REJECT` | Rendered in Public UI (`Phase 29`) |
| --- | --- | --- | --- | --- | --- | --- |
| Legacy `AA-*` | `30` | `0` | `0` | `30` | `0` | **`0`** *(all removed from public rendering)* |
| Pexels `FEI-*` | `41` | `12` | `7` | `0` | `22` | **`12`** *(`5` prototype `HOLD` removed from UI)* |
| Wikimedia `OEI-*` (`CC0 1.0`) | `4` | `4` | `0` | `0` | `0` | **`4`** |
| Met Museum `MET-*` (`CC0`) | `17` | `17` | `0` | `0` | `0` | **`17`** *(`/collections/maison` only)* |
| Adobe Stock Held | `7` | `0` | `7` | `0` | `0` | **`0`** |
| Unregistered Pexels Originals | `8` | `0` | `7` | `0` | `1` | **`0`** |
| **TOTAL** | **`107`** | **`33`** | **`21`** | **`30`** | **`23`** | **`33` (`100% APPROVED`)** |

## 2. Public Unverified Media References Removed & Replaced (Section 4.2)

- **Hero & Open Graph ([`app/layout.tsx`](file:///C:/jwellery/atelier-aurelia/app/layout.tsx), [`cinematic-hero-media.tsx`](file:///C:/jwellery/atelier-aurelia/components/home/cinematic-hero-media.tsx)):** Removed `AA-0031` (`UNKNOWN` portrait) and `AA-0065` (`UNKNOWN` video); replaced primary hero & OG image with `APPROVED` `OEI-0004` (`CC0 1.0` black-velvet jewel still life).
- **Desktop Mega-Menu ([`desktop-navigation.tsx`](file:///C:/jwellery/atelier-aurelia/components/layout/desktop-navigation.tsx)):** Removed `AA-0024` & `AA-0037` (`UNKNOWN`); replaced with `APPROVED` `FEI-0038` & `FEI-0040`.
- **Homepage Sections ([`editorial-home.tsx`](file:///C:/jwellery/atelier-aurelia/components/home/editorial-home.tsx), [`generation-edit.tsx`](file:///C:/jwellery/atelier-aurelia/components/home/generation-edit.tsx)):** Removed `AA-0019`, `AA-0024`, `AA-0057`, legacy collection `AA-*` cards, `FEI-0001`, and `FEI-0010`–`FEI-0013` (`HOLD`); replaced with `APPROVED` (`FEI-0026`, `FEI-0033`, `FEI-0014`, `FEI-0038`, `OEI-0002`, `OEI-0003`) plus built-in typographic `.collection-artwork-placeholder` frames for unmapped paths (`Boys`, `Girls`, `Kids`, `Ruby`, `Heritage`).
- **Collection, Film & Discovery Routes ([`app/collections/page.tsx`](file:///C:/jwellery/atelier-aurelia/app/collections/page.tsx), [`app/collections/[slug]/page.tsx`](file:///C:/jwellery/atelier-aurelia/app/collections/%5Bslug%5D/page.tsx), [`app/discover/[dimension]/[slug]/page.tsx`](file:///C:/jwellery/atelier-aurelia/app/discover/%5Bdimension%5D/%5Bslug%5D/page.tsx), [`editorial-collection.tsx`](file:///C:/jwellery/atelier-aurelia/components/catalogue/editorial-collection.tsx), [`editorial-films.tsx`](file:///C:/jwellery/atelier-aurelia/components/catalogue/editorial-films.tsx)):** Gated all legacy `AA-*` image arrays and `AA-*` video embeds so zero `UNKNOWN` files render, keeping `public/media/*` originals & audit CSVs intact and all `98` master files in `C:\jwellery\photo` untouched.

## 3. Source Access & Strict Coverage Validator Result

- **Pexels Access Check:** `https://www.pexels.com/photo/...-29609196/` returned **`403 Forbidden`** cleanly (zero bypasses).
- **`node scripts/phase18f/validate-image-coverage.mjs`:** **`exit 1` (`80` findings strictly preserved)** — owner uploads of official category Pexels originals into `.cache/phase29-owner-intake/01-media-rights/source-originals/` (or `.cache/phase21-intake/`) remain required.
