# Phase 26 — HTTP Security Headers & CSP Policy

**Implementation:** [`lib/security-config.ts`](file:///C:/jwellery/atelier-aurelia/lib/security-config.ts), [`next.config.ts`](file:///C:/jwellery/atelier-aurelia/next.config.ts), [`proxy.ts`](file:///C:/jwellery/atelier-aurelia/proxy.ts)**Automated Smoke Suite:** [`scripts/security-smoke-test.mjs`](file:///C:/jwellery/atelier-aurelia/scripts/security-smoke-test.mjs)

---

## 1. Enforced Security Header Set (`buildSecurityHeaders`)

Applied globally to `/:path*` via `next.config.ts` and duplicated explicitly on proxy `404` responses in `proxy.ts`:

| Header | Value | Rationale & Verification |
| --- | --- | --- |
| `X-Content-Type-Options` | `nosniff` | Prevents MIME sniffing across pages, images, and MP4 assets. |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Limits referrer leakage on cross-origin links (`lib/collection-discovery.ts` editorial citations). |
| `X-Frame-Options` | `DENY` | Legacy clickjacking defense paired with CSP `frame-ancestors 'none'`. |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=(), payment=()` | Disables sensitive browser APIs unused by Atelier Aurelia. |
| `Cross-Origin-Opener-Policy` | `same-origin` | Isolates browsing context group from cross-origin window openers. |
| `Cross-Origin-Resource-Policy` | `same-origin` | Prevents unauthorized third-party cross-origin embedding of local `/media/` assets (`/_next/image` and `/media/*.mp4` stay same-origin). |
| `Content-Security-Policy` | `default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; media-src 'self'; connect-src 'self'` | Graduates from Phases 4B–25 `Report-Only` to active browser enforcement across all origins, scripts, styles, fonts, images, frames, forms, and videos. |
| `Strict-Transport-Security` | `max-age=31536000` *(conditional only)* | **Disabled locally (`false`).** Emitted only when `ATELIER_ENABLE_HSTS=true` AND `ATELIER_CANONICAL_ORIGIN` passes `isVerifiedCanonicalOrigin()`. `includeSubDomains` and `preload` remain intentionally omitted until all domain subdomains are verified. |

---

## 2. Documented CSP Exceptions

- **`script-src 'self' 'unsafe-inline'`:** Unavoidable for static/PPR Next.js `16.4.6` (`cacheComponents: true`) builds because Next.js emits inline RSC hydration bootstrap scripts (`self.__next_f.push(...)`) inside pre-rendered HTML without per-request dynamic middleware. Because the app has zero `eval()`, zero `dangerouslySetInnerHTML`, zero user-submitted HTML, and React-escaped search output, external script injection and off-origin script loads remain completely blocked (`default-src 'self'`, `object-src 'none'`).
- **`style-src 'self' 'unsafe-inline'`:** Required for Next.js `<Image fill>` layout styles and error fallback inline styling without opening any external stylesheet origin.
- **`img-src 'self' data: blob:`:** Permits local `/media/` assets, Next.js image blur/data URLs, and canvas/object URLs while forbidding any third-party image CDN.
- **Next.js `/_next/image` Optimizer Override:** Next.js Image Optimizer applies its own tighter image-sandbox policy (`script-src 'none'; frame-src 'none'; sandbox;`) on `/_next/image` image responses alongside `COOP: same-origin` and `CORP: same-origin`.
