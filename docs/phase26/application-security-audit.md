# Phase 26 — Application Security Review

**Reviewer Scope:** Routing, query/slug sanitization, file & media paths, intake boundaries, redirects, error responses, and private state isolation.

---

## 1. Attack Surface & Control Matrix

| Area | Files Reviewed | Findings & Controls |
| --- | --- | --- |
| **Authentication / Accounts / Payments** | Whole app | Intentionally absent (`Permissions-Policy: payment=()`); zero user databases, sessions, cookies, or checkout handlers. |
| **Search Query & XSS Safety** | `app/search/page.tsx`, `lib/discovery.ts`, `scripts/security-smoke-test.mjs` | Search input (`q`) is length-bounded (`80` chars), repeated array params are ignored, malformed facet values (`https://attacker.invalid`) are discarded, and XSS payloads (`"><script>AA_SECURITY_CANARY()</script>`) render HTML-escaped (`&lt;script&gt;...`). |
| **Slug Traversal & Redirect Protection** | `proxy.ts`, `lib/security-config.ts`, `app/products/[slug]/page.tsx`, `next.config.ts` | `/collections/%2e%2e%2fREADME.md`, unknown collections, and unallowlisted `/products/*` slugs return HTTP `404` + `X-Robots-Tag: noindex`. Unrecognized `?next=https://attacker.invalid` never triggers a redirect (`HTTP 200`, zero `Location` header). Only `/collections/gifting` -> `/collections/gifts` returns static HTTP `308`. |
| **Next.js Image Optimizer Allowlist** | `next.config.ts`, `scripts/security-smoke-test.mjs` | `images.localPatterns` allows `/media/**` only (`/_next/image?url=%2FREADME.md` returns HTTP `400`). |
| **Catalogue & Private Intake Separation** | `lib/catalogue-contract.ts`, `scripts/phase24/verify-owner-catalogue-intake.mjs`, `scripts/phase25/` | `.cache/phase24-owner-intake/` is gitignored and `verify-owner-catalogue-intake.mjs` enforces `exposedPrivateDirsInPublic === 0`; `sanitizePublicProduct()` strips `ownerApproval` and internal `reviewerId`; `containsUnsafeMarkupOrControl()` rejects markup/control injection. |
| **Error & Stack-Trace Suppression** | `app/error.tsx`, `app/global-error.tsx`, `app/not-found.tsx` | Zero stack traces, `error.message`, or local filesystem paths are rendered in JSX error views. |
| **API / Public Endpoints** | `app/` | Zero custom `/api/*` route handlers exist, minimizing unauthenticated server execution surface. |
