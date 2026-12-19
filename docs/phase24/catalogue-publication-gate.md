# Phase 24 — Allow-Listed Publication Gate & Test Suite

**Gate Module:** [catalogue-contract.ts](file:///C:/jwellery/atelier-aurelia/lib/catalogue-contract.ts)  
**Test Suite:** [catalogue-contract.test.mjs](file:///C:/jwellery/atelier-aurelia/lib/catalogue-contract.test.mjs)  
**Runtime Guardrails:** [proxy.ts](file:///C:/jwellery/atelier-aurelia/proxy.ts), [security-config.ts](file:///C:/jwellery/atelier-aurelia/lib/security-config.ts), [page.tsx](file:///C:/jwellery/atelier-aurelia/app/products/%5Bslug%5D/page.tsx)

---

## 1. Ten-Rule Publication Gate Architecture

1. **Default State:** Unverified or partial records default to `NOT VERIFIED` (`eligible: false`).
2. **Identity & Clean Text Validation:** Validates `recordId`, `sku`, `slug`, `name`, `category`, `description`, `audience`, `itemType`, `collectionSlugs`, and `seo`, rejecting markup/control injection (`<`, `>`, `javascript:`, `vbscript:`, `data:text/html:`, ASCII control bytes).
3. **Evidence Chain Integrity:** Requires `evidence[]` containing `product-identity`, `specifications`, and `availability` field groups with ISO `YYYY-MM-DD` dates.
4. **Metal & Purity Consistency:** Validates `metal.evidenceId` against `evidence[]` and rejects contradictory metal-purity combinations (e.g., `platinum` + `18k`).
5. **Gemstone & Certificate Guardrail:** Requires explicit treatment state, verified `evidenceId`, and mandatory `certificationBody` whenever `certificationId` or `grade` is present.
6. **Price & Availability Gate:** Requires integer `minorUnits >= 0`, ISO currency allowlist, and matching `priceApprovalEvidenceId`; prevents `"available"` or `"made-to-order"` without `"availability"` evidence.
7. **Media Rights Gate:** Requires at least one `"primary"` image with `rightsStatus === "cleared"`, `rightsEvidenceId`, `licenceRef`, and `https://` `licenceUrl`; blocks held `AA-\d+`, `FEI-0041`, and the 7 held Adobe Stock IDs.
8. **Signed Owner Approval Gate:** Requires complete `ownerApproval` metadata; missing owner approval blocks publication and keeps `NOT VERIFIED`.
9. **Batch Conflict Detection (`validateCatalogueBatch`):** Rejects duplicate `recordId`, duplicate `sku`, or duplicate `slug` across a batch.
10. **Runtime Allow-List & Sanitization:** Requires explicit `publicationStatus === "ELIGIBLE FOR PUBLICATION"` and slug membership in `publishedProductSlugs`, strips private `ownerApproval` and `reviewerId` via `sanitizePublicProduct()`, and emits schema.org `Product` JSON-LD only through `buildVerifiedProductJsonLd()` when active + cleared images exist (`null` while empty).

---

## 2. Automated Verification Coverage

`lib/catalogue-contract.test.mjs` adds 12 unit tests covering:
- Empty production guardrails (`verifiedProducts = []`, `publishedProductSlugs = []`).
- Isolated fixture approval + private `ownerApproval` and `reviewerId` redaction.
- Missing `ownerApproval` defaulting to `NOT VERIFIED`.
- Invalid SKU rejection.
- Missing `priceApprovalEvidenceId` rejection.
- Contradictory `platinum` + `18k` metal-purity rejection.
- Gemstone `certificationId` without `certificationBody` rejection.
- Held `AA-0031` media rejection and `rightsStatus: "pending"` block.
- Duplicate SKU/slug/recordId conflict detection in `validateCatalogueBatch`.
- Contradictory live availability, XSS `<script>` injection, and `null` malformed record rejection.
- `READY` status and non-allowlisted slug blocking (`AWAITING OWNER APPROVAL`).
- `buildVerifiedProductJsonLd()` returning `null` when empty and valid `Product` JSON-LD (with zero fabricated `aggregateRating`/`review`) for verified allowlisted fixtures.
