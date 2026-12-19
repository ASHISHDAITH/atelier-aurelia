# Atelier Aurelia — Cloudflare Workers Free Deployment Guide (`docs/cloudflare-deployment.md`)

**Target Platform:** Cloudflare Workers Free Tier (`$0` / Workers Static Assets — zero paid R2, D1, KV, Durable Objects, or Cloudflare Images bindings)
**Adapter Stack:** `@opennextjs/cloudflare@1.21.2` + `wrangler@4.176.0` + `Next.js 16.5.3`
**Status:** Build & local `wrangler dev --local` Worker runtime verified clean; live cloud deploy intentionally paused pending owner sign-off.

---

## 1. Free-Tier Configuration Summary

- [`open-next.config.ts`](../open-next.config.ts): Uses `@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache` (`$0` static asset cache; zero R2 bucket required).
- [`wrangler.jsonc`](../wrangler.jsonc):
  - Worker name: `atelier-aurelia`
  - Entrypoint: `.open-next/worker.js`
  - `compatibility_date`: `"2026-12-16"` (`compatibility_flags: ["nodejs_compat", "global_fetch_strictly_public"]`)
  - Static assets binding: `assets: { directory: ".open-next/assets", binding: "ASSETS" }`
  - `WORKER_SELF_REFERENCE` self-binding for internal Next routing
  - Zero `r2_buckets`, `d1_databases`, `kv_namespaces`, or `images` bindings (`/_next/image` resolves safely through OpenNext's `env.ASSETS` image handler).
- [`next.config.ts`](../next.config.ts): Omitted experimental `cacheComponents` / `partialPrefetching` because Next.js 16 Cache Components rely on runtime `setTimeout()` IO detection that hangs under Cloudflare `workerd` (`opennextjs-cloudflare#1318`). Disabling those two experimental flags (unused in code) resolved `500` Worker timeouts across `/`, `/collections/*`, and redirects cleanly.
- [`.gitignore`](../.gitignore) & [`eslint.config.mjs`](../eslint.config.mjs): Ignore `.open-next/` and `.wrangler/` build artifacts.

---

## 2. Verified Build & Local Worker Runtime Checks

- **Bundle Dry-Run (`wrangler deploy --dry-run`):** `Total Upload: 5838.92 KiB / gzip: 1214.83 KiB` (`1.19 MiB` gzipped < `3 MiB` Free Worker upload limit), `421` static assets indexed.
- **Local Worker Preview (`wrangler dev --local` on port `3040`):**
  - `/` -> `200 OK` (CSP + `X-Frame-Options: DENY` enforced)
  - `/collections/ruby`, `/collections/platinum`, `/collections/maison` -> `200 OK` (CMA + OEI renders intact)
  - `/media/phase1/model-wearing-diamond-necklace-editorial.mp4` -> `200 OK` (`2,806,201` B)
  - `/media/open-editorial/optimized/oei-0015.webp` -> `200 OK` (`image/webp`)
  - `/_next/image?url=...&w=640&q=75` -> `200 OK` (`image/webp`)
  - `/robots.txt` -> `200 OK` (`Disallow: /` prelaunch lock preserved)
  - `/collections/gifting` -> `308 -> /collections/gifts`
  - `/collections/nonexistent-collection-check` -> `404 Not Found`
  - Worker error log scan: `CLEAN` (zero uncaught runtime exceptions or cross-request promise hangs)

---

## 3. Manual Owner Commands

```powershell
# Build Next.js + OpenNext Worker bundle
npm.cmd run cf:build

# Preview locally in Cloudflare workerd (point XDG_CONFIG_HOME to .cache if sandboxed)
npm.cmd run cf:preview

# Deploy manually only after commercial release blockers clear and owner approves
npm.cmd run cf:deploy
```
