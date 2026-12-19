# Phase 28 — Gate F: Production Hosting, Domain, DNS & TLS Certification

- **Gate F Combined Status:** **`BLOCKED — OWNER ACTION REQUIRED`** (`GATE-13` Hosting, `GATE-14` Domain, `GATE-15` DNS, `GATE-16` TLS, `GATE-17` HSTS)

## 1. Current Infrastructure Inspection Results

- **Hosting Configuration:** `.vercel` (`Test-Path .vercel` = `False`) and `vercel.json` (`Test-Path vercel.json` = `False`) do not exist; no production hosting project, deployment target, CDN configuration, or region policy is provisioned.
- **Environment Contracts ([`.env.example`](file:///C:/jwellery/atelier-aurelia/.env.example), [`lib/env-contract.ts`](file:///C:/jwellery/atelier-aurelia/lib/env-contract.ts)):** `.env`, `.env.local`, and `.env.production` do not exist (`False`). Server-only contract defines `ATELIER_CANONICAL_ORIGIN`, `ATELIER_ENABLE_HSTS=false`, `ATELIER_ALLOW_SEARCH_INDEXING=false`, and `ATELIER_PHASE28_LAUNCH_APPROVED=false` (zero `NEXT_PUBLIC_*` secrets).
- **Canonical Domain (`GATE-14`):** No production domain is configured; `getCanonicalOrigin()` defaults to placeholder `https://atelier-aurelia.example` (which intentionally fails `isVerifiedCanonicalOrigin()`).
- **DNS (`GATE-15`) & TLS (`GATE-16`):** Unverified — no registered production domain or hosting IP/CNAME endpoint exists to inspect `A`/`AAAA`/`CNAME`/`CAA`/SPF/DKIM/DMARC records or live TLS 1.2/1.3 certificate chains.
- **HSTS (`GATE-17`):** Intentionally gated off (`isHstsEnabled() === false`) until an authorized production HTTPS domain is live.

## 2. Owner Actions Before Live Launch

1. Select and authorize the production hosting platform and configure server-only `ATELIER_*` environment variables.
2. Provision the canonical domain, DNS (`A`/`AAAA`/`CNAME`, `CAA`), and verified TLS 1.2/1.3 certificate with HTTP-to-HTTPS redirect.
3. Enable `ATELIER_ENABLE_HSTS=true` only after verifying HTTPS on `ATELIER_CANONICAL_ORIGIN`.
