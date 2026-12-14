# Phase 27 — SEO, Metadata & Structured Data Audit

**Audit Scope:** All `77` inventoried routes across Homepage, Collections, Discover, Occasion, Search, Selection, Products (`404`), Robots, Sitemap, and Error boundaries.

---

## 1. Metadata & Heading Compliance

- **Titles & Descriptions:** Every `200` HTML route returned non-empty `<title>` and `<meta name="description">`.
- **Heading Hierarchy:** Fixed `/search` duplicate `<h1>` (`h1Count: 2` -> `1`); every HTML page renders strictly **1** primary `<h1>`.
- **Canonical Domain State:** Unconfigured (`ATELIER_CANONICAL_ORIGIN` defaults safely to `https://atelier-aurelia.example` via `getCanonicalOrigin()`).

---

## 2. Indexing Lock & Catalogue Safeguards

- **`verifiedProducts` & `publishedProductSlugs`:** Strictly `[]` (`0` verified products, `0` published slugs).
- **`/robots.txt`:** Serves `User-Agent: *` / `Disallow: /`.
- **`/sitemap.xml`:** Serves HTTP `200` empty `<urlset>` (`0` URLs while Phase 26 four-factor indexing gate stays closed).
- **`/products/__no_verified_products__` & unknown products:** Return HTTP `404` + `X-Robots-Tag: noindex`, `0` `<script type="application/ld+json">` elements, zero fake SKUs, prices, ratings, or certificates.
- **`/search`, `/selection`, `/selection/compare`:** Retain explicit `noindex` robots metadata.
