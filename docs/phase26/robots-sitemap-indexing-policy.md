# Phase 26 — Robots, Sitemap & Search Engine Indexing Policy

**Implementation:** [`lib/indexing-policy.ts`](file:///C:/jwellery/atelier-aurelia/lib/indexing-policy.ts), [`app/robots.ts`](file:///C:/jwellery/atelier-aurelia/app/robots.ts), [`app/sitemap.ts`](file:///C:/jwellery/atelier-aurelia/app/sitemap.ts)**Unit Tests:** [`lib/indexing-policy.test.mjs`](file:///C:/jwellery/atelier-aurelia/lib/indexing-policy.test.mjs)**Indexing Status:** **`BLOCKED — PRELAUNCH PROTECTION ACTIVE (Disallow: /)`**

---

## 1. Four-Factor Indexing Release Gate (`evaluateIndexingGate`)

Search indexing stays completely disabled (`robotsDisallowAll: true`, `sitemapEnabled: false`) unless **all four** conditions evaluate `true`:

1. `isVerifiedCanonicalOrigin(ATELIER_CANONICAL_ORIGIN)` — Valid `https://` hostname (never `.example`, `.invalid`, `.local`, or `localhost`).
2. `ATELIER_ENABLE_HSTS === "true"` — Production HTTPS confirmed.
3. `ATELIER_ALLOW_SEARCH_INDEXING === "true"` — Explicit search indexing opt-in.
4. `ATELIER_PHASE28_LAUNCH_APPROVED === "true"` — Formal Phase 28 legal, media, backup, and catalogue release sign-off.

---

## 2. Current Pre-Release Behavior

- **`/robots.txt`:** Serves `User-Agent: *` / `Disallow: /`.
- **`/sitemap.xml`:** Serves a valid HTTP `200` empty `<urlset>` (`0` URLs).
- **Private & Utility Routes (`noindex`):**
  - `/search` sets `robots: { index: false, follow: true }`.
  - `/selection` and `/selection/compare` set `robots: { index: false, follow: false }`.
  - Unallowlisted `/products/*` return HTTP `404` + `X-Robots-Tag: noindex`.

---

## 3. Post-Launch Sitemap Allowlist Scope (`getPublicSitemapEntries`)

When the four-factor gate unlocks in Phase 28, `/sitemap.xml` includes **only** canonical public editorial routes (`/`, `/collections`, canonical `collectionRouteSlugs`, discovery taxonomies) plus `publishedProductSlugs`-allowlisted products—never `/search`, `/selection`, `/selection/compare`, `/collections/gifting`, `.cache/`, or unverified product URLs.
