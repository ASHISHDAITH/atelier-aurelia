# Phase 26 — Production Architecture Audit

**Project:** Atelier Aurelia — The House of Light**Baseline Commit Reviewed:** `7092f6565a68388d50af388f597e3c90220ec440`**Framework Stack:** Next.js `16.4.6` (App Router, Turbopack), React `19.3.1`, TypeScript `6.0.3`, Tailwind CSS `4.3.5`

---

## 1. Inspected Architecture & Rendering Boundaries

- **App Router & Caching ([`next.config.ts`](file:///C:/jwellery/atelier-aurelia/next.config.ts)):** Uses `cacheComponents: true`, `partialPrefetching: true`, `poweredByHeader: false`, and strict `images.localPatterns` restricted to `/media/**` (`search: ""`).
- **Fonts & Brand Assets ([`layout.tsx`](file:///C:/jwellery/atelier-aurelia/app/layout.tsx)):** Local SIL OFL `woff2` fonts (`cormorant-garamond-latin-variable.woff2` and `manrope-latin-variable.woff2`) bundled via `next/font/local`. Zero remote Google Font requests.
- **Request-Time Allowlist Boundary ([`proxy.ts`](file:///C:/jwellery/atelier-aurelia/proxy.ts)):** Matches `/collections/:path*` and `/products/:path*`. Enforces `collectionRouteSlugs`, `collectionRouteAliases = ["gifting"]`, and `publishedProductSlugs` (`[]`), returning HTTP `404` + `X-Robots-Tag: noindex` + full security headers on unallowlisted paths.
- **API Routes & Server Actions:** None present. The website runs as a zero-account, zero-checkout, static/PPR editorial application.

---

## 2. Static Pattern Audit (`app/`, `components/`, `lib/`, `proxy.ts`, `next.config.ts`)

| Pattern Searched | Result | Assessment |
| --- | --- | --- |
| `process.env` | `0` pre-Phase 26 usages; added strict server-only env contract in [`lib/env-contract.ts`](file:///C:/jwellery/atelier-aurelia/lib/env-contract.ts) | Safe; zero secrets or `NEXT_PUBLIC_*` leakage. |
| `NEXT_PUBLIC_` | `0` occurrences | Verified clean. |
| `fetch(` / external APIs | `0` runtime calls | Zero browser or SSR third-party fetches. |
| `dangerouslySetInnerHTML`, `eval(`, `new Function` | `0` occurrences | Product JSON-LD renders via JSX `<script type="application/ld+json">{JSON.stringify(...)}</script>` only when `verifiedProducts` contains active allowlisted entries (`null` today). |
| External `https://` links | Source citations in `lib/free-editorial-media.ts`, `lib/met-heritage-data.json`, `lib/collection-discovery.ts`, plus fallback canonical origin (`https://atelier-aurelia.example`) | Informational/reference links only; zero embedded scripts, pixels, or widgets. |
| Server-side filesystem access | Build/test scripts only; zero runtime user-controlled `fs` reads in `app/` | Clean static/data isolation. |

---

## 3. Issues Discovered & Resolved in Phase 26

1. **Report-Only CSP Only:** Upgraded `Content-Security-Policy-Report-Only` to enforced `Content-Security-Policy` in [`lib/security-config.ts`](file:///C:/jwellery/atelier-aurelia/lib/security-config.ts) alongside `Cross-Origin-Opener-Policy: same-origin`, `Cross-Origin-Resource-Policy: same-origin`, and gated conditional HSTS.
2. **Hardcoded Placeholder Origin:** Centralized `"https://atelier-aurelia.example"` behind `getCanonicalOrigin()` in [`lib/env-contract.ts`](file:///C:/jwellery/atelier-aurelia/lib/env-contract.ts), keeping `.example` rejected by `isVerifiedCanonicalOrigin()`.
3. **Missing Root Global Error Boundary & Sitemap Gate:** Added Obsidian-themed [`app/global-error.tsx`](file:///C:/jwellery/atelier-aurelia/app/global-error.tsx) and environment-gated [`app/sitemap.ts`](file:///C:/jwellery/atelier-aurelia/app/sitemap.ts) paired with [`lib/indexing-policy.ts`](file:///C:/jwellery/atelier-aurelia/lib/indexing-policy.ts).
4. **Missing CI Security Gate:** Added least-privilege [`ci-security.yml`](file:///C:/jwellery/atelier-aurelia/.github/workflows/ci-security.yml) under `.github/workflows/`.
5. **No Hosting Config Found:** `.vercel/` and `vercel.json` do not exist in the repository; external hosting, DNS, TLS, and off-machine backups remain owner actions.
