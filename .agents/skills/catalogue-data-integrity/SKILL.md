---
name: catalogue-data-integrity
description: Enforce empty verifiedProducts safety, unknown-slug 404 boundaries, unbiased search matching, and truthful product-data ingestion checks across Atelier Aurelia. Use when modifying lib/catalogue.ts, app/products/, app/search/, or discovery filtering.
---

# Catalogue Data Integrity

Prevent unverified products, invented prices, synthetic SKUs, or unsubstantiated material/gemstone grades from entering public routes or search output.

## Trigger & Inputs
Invoke before altering `lib/catalogue.ts`, `lib/catalogue-taxonomy.ts`, `lib/security-config.ts`, `app/products/[slug]/page.tsx`, `app/search/page.tsx`, or `tests/`.

## Verification Steps
1. **Empty Catalogue Gate:** Assert `verifiedProducts.length === 0` and `publishedProductSlugs.length === 0` until a documented, owner-authorized source dataset exists with verified SKU, pricing, hallmark, gemstone report/identity, availability, and cleared photography.
2. **Fail-Closed Product Routes:** Confirm `proxy.ts` and `app/products/[slug]/page.tsx` return `404` for unknown slugs with zero static fallback product cards.
3. **Truthful Search & Editorial Disclaimers:** Ensure `app/search/page.tsx` matches verified collection/journey metadata cleanly and displays an honest empty product notice rather than dummy SKUs or prototype photography masked as merchandise.
4. **Met Archive Separation:** Confirm `/collections/maison` and `MET-*` items remain explicitly framed as open-access historical reference objects, never Atelier Aurelia inventory.

## Output Format
- Guardrail status (`verifiedProducts count | proxy 404 test | search behavior | Met archive separation | PASS/FAIL`).
