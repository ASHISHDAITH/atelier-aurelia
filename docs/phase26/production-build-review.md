# Phase 26 — Production Build Review

**Framework:** Next.js `16.4.6` (Turbopack)**Latest Build ID:** `j0_150geSlbSFGUB-JyDg` (`85` static/PPR routes)

---

## 1. Build Route Architecture Summary

- **Static (`○`) Routes:** `/`, `/_not-found`, `/collections/gifting` (`308` redirect), `/discover/wearer/women`, `/icon.svg`, `/robots.txt`, `/selection`, `/selection/compare`, `/sitemap.xml`
- **Partial Prerender (`◐`) Routes:** `/collections`, `/collections/[slug]` (`women`, `men`, +13 paths), `/discover/[dimension]/[slug]` (+53 paths), `/products/[slug]` (`__no_verified_products__` -> `notFound()`), `/search`
- **Proxy Middleware (`ƒ Proxy`):** Runs lightweight path allowlisting only on `/collections/:path*` and `/products/:path*`.

---

## 2. Production Baseline Checks

- **Warnings & Errors:** Zero TypeScript (`tsc --noEmit`), ESLint (`eslint .`), or Next.js build errors.
- **Image Optimization:** Bounded cleanly via `images.localPatterns` (`/media/**`, empty search query) with `0` third-party image hosts.
- **Font Loading:** Local `Cormorant Garamond` and `Manrope` variable WOFF2 files bundled by `next/font/local` (`display: "swap"`).
- **Client JavaScript Boundaries:** Only interactive controls (`SiteHeader`, `MobileNavigation`, `SelectionProvider`, `EditorialPointer`, `QuickDossier`, `ProductGallery`, `Error`, `GlobalError`) use `"use client"`; core editorial pages, Met archive, and discovery catalogues render as React Server Components.
- **Phase 27 Scope Note:** Full Core Web Vitals (LCP, CLS, INP) and end-to-end Lighthouse audits belong to Phase 27.
