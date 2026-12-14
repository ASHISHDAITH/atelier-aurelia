# Phase 27 — Performance Optimization Report

**Method:** Evidence-first (`Inspect -> Measure -> Fix -> Test`). Only measured bottlenecks were modified.

---

## 1. Verified Optimizations Implemented

1. **Eliminated Search Streaming Layout Shift (`CLS: 0.4395` -> `0.000`):**
   - **Root Cause (`app/search/page.tsx`):** Wrapping the entire `search-hero` heading and `ProductDiscovery` inside `<Suspense>` caused a two-stage vertical expansion when dynamic `searchParams` streamed in, shifting `search-footnote` and `SiteFooter` down (`CLS = 0.4395` on desktop `1440x900`).
   - **Fix:** Moved the static `<h1>` heading outside `<Suspense>` and set a `minHeight: "42rem"` reservation on `<SearchFallback />` matching streamed discovery height. Verified post-fix `CLS = 0` across all 16 route+viewport measurements.
2. **Hero LCP Early Preload (`1248 ms` -> `280 ms` on Desktop `/`):**
   - **Root Cause (`components/home/cinematic-hero-media.tsx` & `app/collections/[slug]/page.tsx`):** Hero poster `<Image>` used deprecated/manual `loading="eager"` without Next.js 16 `<Image preload />` `<link rel="preload" as="image">` emission.
   - **Fix:** Replaced `loading="eager"` with non-deprecated `preload` alongside `fetchPriority="high"` on [`cinematic-hero-media.tsx`](file:///C:/jwellery/atelier-aurelia/components/home/cinematic-hero-media.tsx) and non-gift collection hero images in [`app/collections/[slug]/page.tsx`](file:///C:/jwellery/atelier-aurelia/app/collections/%5Bslug%5D/page.tsx). Desktop `/` LCP dropped cleanly from `1248 ms` to `280 ms`.

---

## 2. Preserved Architecture Boundaries

- Retained `next@16.4.6`, `cacheComponents: true`, `partialPrefetching: true`, and local WOFF2 variable fonts without adding remote CDNs or unnecessary dynamic imports.
- Preserved editorial photography quality and mobile video suppression (`isMobileViewport` + `prefers-reduced-motion: reduce`) so mobile does not wastefully preload desktop MP4s (`mediaKb: 0` on `390x844`).
