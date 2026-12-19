# Phase 26 — Domain, DNS, TLS & HTTPS Preflight Checklist

**Domain & TLS Classification:** **`BLOCKED — CANONICAL DOMAIN & DNS UNCONFIGURED`**

---

## 1. Current Repository State

- Fallback `metadataBase` and JSON-LD origin default to `https://atelier-aurelia.example` via `getCanonicalOrigin()` ([`lib/env-contract.ts`](file:///C:/jwellery/atelier-aurelia/lib/env-contract.ts)).
- `isVerifiedCanonicalOrigin()` returns `false` until a real HTTPS production domain is supplied via `ATELIER_CANONICAL_ORIGIN`.
- No DNS records, TLS certificates, or domain registrar credentials exist in the repository.

---

## 2. Owner Verification Checklist Before Launch

| Check Item | Owner Action | Expected Verification Evidence |
| --- | --- | --- |
| **Canonical Domain Selection** | Choose authoritative apex or `www` hostname | Set `ATELIER_CANONICAL_ORIGIN=https://<domain>` |
| **DNS A / CNAME / CAA** | Point DNS to authorized hosting provider; configure `CAA` issuer restriction | Verified `dig` / DNS propagation output |
| **TLS Certificate & HTTPS** | Provision TLS `1.2`/`1.3` certificate via host | Valid certificate chain without expiry warnings |
| **HTTP → HTTPS Redirect** | Verify `http://<domain>` redirects permanently (`301`/`308`) to `https://<domain>` | Live `curl -I http://...` evidence |
| **Host Normalization** | Redirect non-canonical host (`www` <-> apex) cleanly | Single canonical host across HTML & `canonical` tags |
| **HSTS Activation** | Enable `ATELIER_ENABLE_HSTS=true` **only** after HTTPS + redirect verify | Live `Strict-Transport-Security: max-age=31536000` header verified |
| **Certificate Renewal** | Confirm managed auto-renewal or expiry alerts | Host/registrar alert active |
