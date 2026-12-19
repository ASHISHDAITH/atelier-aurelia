# Phase 27 — Security Regression Report

**Verification Command:** `node scripts/security-smoke-test.mjs` + Chrome CDP enforced CSP checks (`run-phase27-qa.mjs`)

---

## 1. Phase 26 Controls Confirmed Intact

- **Enforced Headers Verified on Live HTTP Responses:** `Content-Security-Policy` (upgraded Next Image Sandbox CSP on `/_next/image`), `Cross-Origin-Opener-Policy: same-origin`, `Cross-Origin-Resource-Policy: same-origin`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()`, `X-Powered-By` absent, and `Strict-Transport-Security` intentionally absent on local HTTP.
- **Zero CSP Browser Violations:** All `16` headless Chrome scans across Desktop (`1440x900`) and Mobile (`390x844`) plus interactive mobile menu and search journeys executed cleanly with `0` `securitypolicyviolation` events and `0` console errors.
- **Injection, Traversal & Open Redirect Guards:** Search XSS canary HTML-escaped; `80`-char query limit active; `/collections/%2e%2e%2fREADME.md` -> `404`; `/?next=https://attacker.invalid` -> no redirect; `/_next/image?url=%2FREADME.md` -> `400`.
- **Private Intake & Staging Exclusions:** `verify-owner-catalogue-intake.mjs` passed (`exposedPrivateDirsInPublic: 0`); Phase 25 local staging backup validated intact outside repository (`871/871` files).
