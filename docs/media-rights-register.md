# Atelier Aurelia — Media Rights & Legal Clearance Register

**Core Governance Rule:** Zero unverified, watermarked, third-party-branded, model-release-unverified, `UNKNOWN`, `HOLD`, or `REJECT` visuals may render in public routes (`app/`, `components/`).

| Registry Stream | Approved & Renderable | Held / Unverified / Rejected (`0` in Public UI) | Rights Basis & Boundary |
|---|---:|---:|---|
| `OEI-0001`..`OEI-0163` | **133** | `30` HOLD | `CC0 1.0` (`OEI-0001`..`0120`) + commercial free `Unsplash License` (`OEI-0121`..`0163`) — full source page, SHA-256 & screening logged in `phase23-open-editorial-register.csv`. `30` stone cylinders/vases/coins/cases/cutouts placed on `hold` (`0` in UI). Illustrative study only; no Atelier Aurelia product/purity claim. |
| `FEI-*` (Pexels) | **13** | `1` HOLD (`FEI-0041`), `5` `prototype-only`, `22` `REJECT` | Verified Pexels Free download bytes & visual pass (`free-editorial-image-register.csv`), including `FEI-0042` Emerald cover. `FEI-0041` stays isolated on `HOLD` pending Pronin Inc. reconciliation. |
| `MET-*` (Met Museum) | **17** | 0 | `CC0 Open Access` — strictly scoped to historical archive storytelling on `/collections/maison`. |
| `AA-*` & Adobe Stock | **1** (`AA-0065` hero film) | `30` `UNKNOWN` (`AA-*`), `7` Adobe Stock `HOLD`, `8` unregistered originals `HOLD`/`EXCLUDED` | Enforced via `lib/phase29-closure.test.mjs` (`0` unapproved paths rendered in UI). |

**Verification Tests:** `lib/category-media.test.mjs` (`validate:category-media`), `lib/phase29-closure.test.mjs`, `scripts/phase18f/verify-open-access-heritage.mjs`.
