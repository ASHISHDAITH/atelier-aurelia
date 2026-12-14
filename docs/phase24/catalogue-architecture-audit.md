# Phase 24 — Catalogue Architecture Audit

**Project:** Atelier Aurelia — The House of Light  
**Audit Date:** 2026-12-14  
**Scope:** End-to-end catalogue data flow, discovery, private selection, routing, search, SEO metadata, structured data, and empty-catalogue guardrails.

---

## 1. Existing Product Types, Contract & Data Sources

| Layer | File | Current Role & Findings |
| --- | --- | --- |
| Canonical collections & legacy verifier | [catalogue.ts](file:///C:/jwellery/atelier-aurelia/lib/catalogue.ts) | Defines `collections` (15 canonical collection objects), `verifiedProducts: VerifiedProduct[] = []`, `editorialAssets` (14 `AA-*` references), and `validateVerifiedProduct()`. Duplicated primary-media checks were removed during Phase 24 while preserving all existing test signatures. |
| Owner-verified product data contract | [catalogue-contract.ts](file:///C:/jwellery/atelier-aurelia/lib/catalogue-contract.ts) | Introduced in Phase 24 (`OWNER_CATALOGUE_CONTRACT_VERSION = "2026-12-14.v1"`). Enforces schema checks, metal/purity compatibility, gemstone evidence & treatment disclosure, media rights checks, XSS/control-character sanitization, allow-list publication gating, private-field stripping, and safe `Product` JSON-LD serialization. |
| Discovery & presentation helpers | [discovery.ts](file:///C:/jwellery/atelier-aurelia/lib/discovery.ts) | Exposes `parseDiscoveryFilters`, `getPublishedProducts`, `getAllowlistedPublishedProducts`, `filterProducts`, `findPublishedProduct`, `getApprovedProductImages`, `getApprovedProductVideos`, `nextGalleryIndex`, and `formatVerifiedPrice`. |
| Private Selection persistence | [selection.ts](file:///C:/jwellery/atelier-aurelia/lib/selection.ts) | Stores only verified product IDs (`MAX_SELECTION_SIZE = 6`) under `SELECTION_STORAGE_KEY`, stripping stale, invalid, or unpublished IDs on read and cross-tab sync. |
| Request-time security & allowlist | [security-config.ts](file:///C:/jwellery/atelier-aurelia/lib/security-config.ts) | Holds `collectionRouteSlugs`, `collectionRouteAliases = ["gifting"]`, `publishedProductSlugs = []`, and `securityHeaders` (including `Content-Security-Policy-Report-Only`). |

---

## 2. Collection-to-Product & Routing Flow

1. **Request Interception ([proxy.ts](file:///C:/jwellery/atelier-aurelia/proxy.ts)):** Intercepts `/collections/:path*` and `/products/:path*`. Rejects unknown or traversal-like slugs and checks `allowedProducts = new Set(publishedProductSlugs)`. Any unallowlisted product slug returns HTTP `404` with `X-Robots-Tag: noindex`.
2. **Collection Index & Detail Routes (`app/collections/`):** Render editorial collection narratives and `ProductDiscovery` fed by `verifiedProducts` (`[]`). When empty, UI renders explicit empty-catalogue messaging without synthetic cards, SKU codes, or prices.
3. **Product Detail Route ([page.tsx](file:///C:/jwellery/atelier-aurelia/app/products/%5Bslug%5D/page.tsx)):**
   - `generateStaticParams()` emits only `{ slug: "__no_verified_products__" }` while `verifiedProducts` is empty.
   - `publishedProduct(slug)` enforces `publishedProductSlugs` allowlist membership alongside `findPublishedProduct(verifiedProducts, slug)`.
   - `generateMetadata()` returns `{ title: "Product unavailable", robots: { index: false, follow: false } }` when unavailable.
   - `buildVerifiedProductJsonLd(...)` returns `null` when empty or unverified, preventing any fake `Product` schema markup.
4. **Search Route ([page.tsx](file:///C:/jwellery/atelier-aurelia/app/search/page.tsx)):** Sets `robots: { index: false, follow: true }`, displays up to 8 matching editorial collection/journey links explicitly labeled `(not live product listings)`, and passes `verifiedProducts` into `ProductDiscovery`.
5. **Private Selection & Comparison (`app/selection/page.tsx`, `app/selection/compare/page.tsx`):** Both enforce `robots: { index: false, follow: false }` and read only allowlisted verified records via `getActiveProductIds`.
6. **Crawler Control ([robots.ts](file:///C:/jwellery/atelier-aurelia/app/robots.ts)):** Serves `userAgent: "*"`, `disallow: "/"` with no `sitemap.xml` exposing unverified product URLs.

---

## 3. UI Components & Fallback Audit

Inspected [product-discovery.tsx](file:///C:/jwellery/atelier-aurelia/components/discovery/product-discovery.tsx), [product-card.tsx](file:///C:/jwellery/atelier-aurelia/components/discovery/product-card.tsx), [quick-dossier.tsx](file:///C:/jwellery/atelier-aurelia/components/discovery/quick-dossier.tsx), and [product-gallery.tsx](file:///C:/jwellery/atelier-aurelia/components/discovery/product-gallery.tsx):

- Empty catalogue displays `"The catalogue is being prepared."` and `"0 verified pieces"`.
- No fallback sample items, hardcoded currency figures, stock counts, or unverified gemstone claims render in DOM.
- Editorial collection photography (`FEI-*` / `OEI-*` / Met CC0 in `/collections/maison`) remains clearly decoupled from purchasable SKU cards.

---

## 4. Audit Conclusions

- **Leakage Risk:** None observed in production runtime paths while `verifiedProducts = []` and `publishedProductSlugs = []`.
- **Dual Defense-in-Depth:** Product publication now requires BOTH owner-verified passing of `evaluatePublicationGate` AND explicit inclusion in `publishedProductSlugs`.
- **Action Required Before Commercial Launch:** Owner must supply real product records and primary source evidence through `.cache/phase24-owner-intake/` (see [catalogue-owner-intake-guide.md](file:///C:/jwellery/atelier-aurelia/docs/phase24/catalogue-owner-intake-guide.md)).
