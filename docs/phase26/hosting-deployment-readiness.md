# Phase 26 — Hosting & Deployment Readiness Assessment

**Hosting Classification:** **`BLOCKED — EXTERNAL HOSTING SETTINGS UNCONFIGURED`**

---

## 1. Inspected Repository Hosting Evidence

- **Vercel Project Linkage (`.vercel/`):** Absent (`Test-Path .vercel` returned `False`).
- **Custom Hosting Config (`vercel.json`):** Absent.
- **GitHub Repository (`origin`):** `https://github.com/ASHISHDAITH/atelier-aurelia` (feature branch `feat/phase-4c-private-selection`, default `main` at `808b56caafe80a41a4597eba5df8fa64173e19d7`).
- **Automated Deployment Triggers:** None configured in `.github/workflows/`. [`ci-security.yml`](file:///C:/jwellery/atelier-aurelia/.github/workflows/ci-security.yml) performs verification only and explicitly does not deploy.

---

## 2. Verified Build & Framework Profile

- **Framework:** Next.js `16.4.6` (`App Router`, `Turbopack`, `cacheComponents: true`, `partialPrefetching: true`)
- **Install Command:** `npm ci`
- **Build Command:** `npm run build` (`next build`)
- **Start Command:** `npm run start` (`next start`)
- **Recommended Node Runtime:** Node.js `22.x` LTS (validated in CI workflow; local verified on Node `v26.13.1`)
- **Server / Edge Handlers:** `proxy.ts` enforces allowlist checks on `/collections/:path*` and `/products/:path*`.
- **Image Optimization:** Native Next Image Optimizer (`localPatterns` restricted strictly to `/media/**`). No remote image hosts allowed.

---

## 3. Hosting Prerequisites Required from Owner

1. Select and authorize the production hosting target (e.g., Vercel team/project or equivalent Node-compatible Next.js host) without altering billing until Phase 28 launch sign-off.
2. Link the production project to the `main` branch only after Phase 27 QA and Phase 28 release approval.
3. Configure server-only release gating variables per [`.env.example`](file:///C:/jwellery/atelier-aurelia/.env.example) (`ATELIER_CANONICAL_ORIGIN`, `ATELIER_ENABLE_HSTS`, `ATELIER_ALLOW_SEARCH_INDEXING`, `ATELIER_PHASE28_LAUNCH_APPROVED`), keeping preview deployments non-indexable.
