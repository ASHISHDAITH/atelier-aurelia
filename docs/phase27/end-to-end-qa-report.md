# Phase 27 — End-to-End User Journeys Report

**Automation Runner:** [`scripts/phase27/run-phase27-qa.mjs`](file:///C:/jwellery/atelier-aurelia/scripts/phase27/run-phase27-qa.mjs)

---

## Verified Journey Results

| Journey | Route Coverage & Checks | Result |
| --- | --- | --- |
| **1. Homepage to Collections** | Loaded `/`, opened desktop/mobile navigation, probed all `71` internal links (`0` errors), opened `/collections` & `/collections/women` + breadcrumbs | **PASS** |
| **2. Occasion Discovery** | Probed all `26` `/discover/occasion/*` routes (`200`), loaded `/discover/occasion/wedding` in Chrome (`0` broken images, `LCP 144 ms`, `CLS 0`) | **PASS** |
| **3. Search Safety & Queries** | Verified `/search`, `/search?q=diamond`, XSS payload HTML-escaping, and `80`-char limit; fixed duplicate `<h1>` and `0.4395` streaming CLS -> `0` (`0` fake products) | **PASS** |
| **4. Private Selection & Comparison** | Verified `/selection` (`200`, `noindex, nofollow`), `/selection/compare` (`200`), empty state (`0/6`), and narrow mobile layout (`390x844`, `0` overflow) | **PASS** |
| **5. Product Route Protection** | Verified `/products/__no_verified_products__` and unknown slugs return HTTP `404` + `X-Robots-Tag: noindex`, `0` JSON-LD scripts (`verifiedProducts = []`, `publishedProductSlugs = []`) | **PASS** |
| **6. Heritage & Maison** | Verified `/collections/maison` in Chrome (`LCP 128 ms`, `0` axe violations), `verify-maison-build.mjs` (`17` Met CC0 placements), `verify-open-access-heritage.mjs` (`22/22`) | **PASS** |
| **7. Navigation, Keyboard & Motion** | Tested `MobileNavigation` open (`122 ms`, focus moves inside `#mobile-menu`), `Escape` close (`130 ms`, `focusReturnedToToggle: true`), `prefers-reduced-motion` (`videoMountedUnderReducedMotion: false`) | **PASS** |
| **8. Error Boundaries & Security** | Verified `/a-route-that-does-not-exist` (`404`, refined copy, zero filesystem/stack leakage) and `security-smoke-test.mjs` | **PASS** |
