# Phase 24 — Private Owner Catalogue Intake Guide

**Intake Directory (Gitignored):** `.cache/phase24-owner-intake/`  
**Verification Command:** `node --experimental-strip-types scripts/phase24/verify-owner-catalogue-intake.mjs`  
**Contract Reference:** [catalogue-data-contract.md](file:///C:/jwellery/atelier-aurelia/docs/phase24/catalogue-data-contract.md)

---

## 1. Directory Boundaries & Privacy Rules

- `.cache/` is excluded from Git by [`.gitignore`](file:///C:/jwellery/atelier-aurelia/.gitignore).
- Never store supplier invoices, assay certificates, gemstone lab reports, pricing sheets, or signed owner approvals under `public/`, `app/`, `components/`, or any public API response.
- The templates provided inside `.cache/phase24-owner-intake/`:
  - `README.md`
  - `owner-catalogue-template.json` (`"records": []`)
  - `owner-catalogue-template.csv` (header-only 42-column schema)

---

## 2. Required Supporting Owner Evidence Per Product

A CSV row or JSON object alone **does not** qualify a product for publication. Every factual claim must reference a primary supporting document stored privately outside `public/`:

1. **Product Identity & SKU Approval (`product-identity`):** Signed SKU sheet (`AA-{AUDIENCE}-{TYPE}-00001`), workshop origin record, and final `ownerApproval` sign-off (`approvedBy`, `authorityRole`, `approvalRef`, `approvalDate`, `lastVerifiedAt`).
2. **Metal & Hallmark Assay (`metal-purity`):** Assay office stamp, hallmarked supplier invoice, or metallurgical test record matching `METAL_ALLOWED_PURITIES`.
3. **Gemstone & Treatment Disclosure (`gemstone-certification`):** Lab report or supplier invoice naming exact species, treatment state (`none-disclosed`, `heat`, `oil-resin`, `diffusion`, `irradiated`, or `unknown`), `certificationBody`, and `certificationId`.
4. **Dimensions & Weight (`specifications`):** Verified physical caliper/scale specification (`mm`, `cm`, `in`, `g`, or `ct`).
5. **Commercial Pricing (`pricing`):** Owner-signed price schedule in integer `minorUnits` and approved ISO currency.
6. **Inventory Status (`availability`):** Confirmed workshop or stock record for `available` or `made-to-order`.
7. **Commercial Product Photography Rights:** Rights-cleared license record (`rightsStatus: "cleared"`, `licenceRef`, `https://` `licenceUrl`, `rightsEvidenceId`). Historical museum photos, held Adobe Stock assets, `FEI-0041`, and `UNKNOWN` `AA-*` images cannot be used as product images.

---

## 3. Running Verification

Run from `C:\jwellery\atelier-aurelia`:

```powershell
node --experimental-strip-types scripts/phase24/verify-owner-catalogue-intake.mjs
```

The verifier scans non-template JSON files in `.cache/phase24-owner-intake/`, checks for any private intake folder accidentally placed inside `public/`, validates every record through `validateCatalogueBatch()`, and prints exact machine-readable reconciliation metrics.
