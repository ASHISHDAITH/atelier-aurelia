# Phase 26 — Production Environment Variable Contract

**Contract Helper:** [`lib/env-contract.ts`](file:///C:/jwellery/atelier-aurelia/lib/env-contract.ts)**Template:** [`.env.example`](file:///C:/jwellery/atelier-aurelia/.env.example)

---

## 1. Audited Variables (Zero Production Secrets Required Today)

Inspection across `app/`, `components/`, `lib/`, `proxy.ts`, and `next.config.ts` confirmed that Atelier Aurelia currently requires **zero API keys, database URLs, payment secrets, or analytics tokens**. Four optional server-only release-gating controls were introduced in Phase 26:

| Variable Name | Purpose | Required | Phase | Scope | Example Placeholder | Production Default |
| --- | --- | --- | --- | --- | --- | --- |
| `ATELIER_CANONICAL_ORIGIN` | Sets canonical HTTPS origin for `metadataBase`, `Product` JSON-LD, `robots.ts`, and `sitemap.ts` | Optional (Required at commercial launch) | Build & Runtime | Server-only | `https://atelieraurelia.example-domain.tld` | Falls back safely to `https://atelier-aurelia.example` while `isVerifiedCanonicalOrigin()` returns `false`. |
| `ATELIER_ENABLE_HSTS` | Enables `Strict-Transport-Security: max-age=31536000` only alongside a verified HTTPS canonical domain | Optional | Runtime / Config | Server-only | `false` | `false` (disabled in local HTTP and unverified previews). |
| `ATELIER_ALLOW_SEARCH_INDEXING` | Explicit opt-in flag for search engine crawlability | Optional | Build & Runtime | Server-only | `false` | `false` (`robots.txt` stays `Disallow: /`). |
| `ATELIER_PHASE28_LAUNCH_APPROVED` | Explicit Phase 28 commercial launch sign-off check | Optional | Build & Runtime | Server-only | `false` | `false` (blocks indexing until commercial gates clear). |

---

## 2. Safeguards Enforced

- Zero `NEXT_PUBLIC_*` variables are declared, preventing configuration flags from leaking into client JS bundles unless intentionally exported.
- `.env`, `.env.local`, and `.env.production` are absent from the repository and excluded from Git and Phase 25 backups.
- `isVerifiedCanonicalOrigin()` rejects `http://`, `localhost`, `127.0.0.1`, `.example`, `.invalid`, and `.local` hosts.
