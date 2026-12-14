# Phase 24 — Owner-Verified Product Data Contract

**Contract Version:** `2026-12-14.v1`  
**Implementation:** [catalogue-contract.ts](file:///C:/jwellery/atelier-aurelia/lib/catalogue-contract.ts)

---

## 1. Mandatory vs. Evidence-Backed Optional Fields

| Field | Type / Format | Requirement & Guardrails |
| --- | --- | --- |
| `recordId` | Non-empty string (`len >= 3`, no HTML/control chars) | Unique per batch. |
| `sku` | `^AA-(WOM|MEN|KID|UNI)-(NEC|RIN|BRA|EAR|BAN|PEN|SET)-\d{5}$` | Owner-assigned SKU; duplicates rejected across batch. |
| `slug` | `^[a-z0-9]+(?:-[a-z0-9]+)*$` | Must also be listed in `publishedProductSlugs` to publish. |
| `name`, `category`, `description` | Clean plain text (`!containsUnsafeMarkupOrControl`) | Rejects HTML tags, `javascript:`/`vbscript:`/`data:text/html:`, and ASCII control characters. |
| `audience` | `women` \| `men` \| `kids` | Must match `catalogueTaxonomy.audiences`. |
| `itemType` | `ProductItemType` | Must match `catalogueTaxonomy.jewelleryTypes`. |
| `collectionSlugs` | Non-empty array of canonical slugs | Every item must match one of the 15 `collections` slugs in [catalogue.ts](file:///C:/jwellery/atelier-aurelia/lib/catalogue.ts). |
| `occasions` | Optional `ProductOccasion[]` | Must match `discoveryTaxonomy.occasions` when provided. |
| `metal` | `{ material, purity?, hallmark?, evidenceId }` or `null` | When non-null, `evidenceId` must exist in `evidence[].sourceRecordId`; `purity` must satisfy `METAL_ALLOWED_PURITIES[material]`. |
| `gemstones` | Array (`[]` if no gemstone claim) | Each entry requires clean `species`, explicit `treatment` (`none-disclosed`, `heat`, `oil-resin`, `diffusion`, `irradiated`, or `unknown`), and matching `evidenceId`. Any `certificationId` or `grade` requires `certificationBody`. |
| `measurements` | Non-empty array of `{ label, value, unit, evidenceId }` | Finite positive `value`; `unit` restricted to `mm`, `cm`, `in`, `g`, `ct`. |
| `price` | `{ minorUnits, currency, priceApprovalEvidenceId }` or `null` | Integer `minorUnits >= 0`; `currency` restricted to `USD, EUR, GBP, CHF, JPY, AED, INR, SGD, AUD, CAD`; `priceApprovalEvidenceId` must exist in `evidence[]`. |
| `availability` | `available` \| `made-to-order` \| `unavailable` \| `unknown` | `available` and `made-to-order` require an `"availability"` entry in `evidence[]`. |
| `media` | Non-empty array of `{ assetId, role, rightsStatus, ... }` | At least one `role === "primary"` with `rightsStatus === "cleared"`, `rightsEvidenceId`, `licenceRef`, and `https://` `licenceUrl`. Explicitly rejects `AA-\d+`, `FEI-0041`, and the 7 held Adobe Stock IDs (`562397229`, `443896203`, `344981130`, `548631691`, `191639416`, `143191304`, `469822055`). |
| `evidence` | Array of `{ fieldGroup, sourceRecordId, reviewerId, verifiedAt }` | Must include `product-identity`, `specifications`, and `availability` groups with valid ISO `YYYY-MM-DD` `verifiedAt`. |
| `seo` | `{ title, description }` | Clean plain text only; no guessed specs or invented claims. |
| `ownerApproval` | `{ approvedBy, authorityRole, approvalRef, approvalDate, lastVerifiedAt }` or `null` | Missing approval keeps `publicationDecision` at `NOT VERIFIED` and blocks eligibility. Stripped from public output via `sanitizePublicProduct()`. |
| `publicationStatus` | `NOT VERIFIED` (default) \| `DRAFT` \| `READY` \| `ELIGIBLE FOR PUBLICATION` | Only `ELIGIBLE FOR PUBLICATION` plus allowlist membership passes the gate. |

---

## 2. Metal Purity Compatibility Matrix (`METAL_ALLOWED_PURITIES`)

- **yellow-gold:** `9k, 14k, 18k, 22k, 24k, 375, 585, 750, 916, 999`
- **rose-gold:** `9k, 14k, 18k, 22k, 375, 585, 750, 916`
- **white-gold:** `9k, 14k, 18k, 375, 585, 750`
- **platinum:** `PT850, PT900, PT950, PT999, 850, 900, 950, 999`
- **silver:** `800, 925, 958, 999, sterling`

Contradictory pairs (e.g., `platinum` with `18k`, or `silver` with `PT950`) are classified as `conflictingEvidence` and trigger `REJECTED`.

---

## 3. Public Projection & Structured Data Safety

- `sanitizePublicProduct(record, allowlistedSlugs)` strips `ownerApproval` and replaces private `reviewerId` identifiers with `"verified-editorial-record"`.
- `buildVerifiedProductJsonLd(product, images, baseUrl)` returns `null` when `verifiedProducts` is empty or `images.length === 0`, and never invents `aggregateRating` or `review` fields.
