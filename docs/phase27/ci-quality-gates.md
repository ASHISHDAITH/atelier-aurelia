# Phase 27 â€” CI & Automated Quality Gates

**Workflow:** [`.github/workflows/ci-security.yml`](file:///C:/jwellery/atelier-aurelia/.github/workflows/ci-security.yml)
**Added Regression Tests:** [`lib/phase27-qa.test.mjs`](file:///C:/jwellery/atelier-aurelia/lib/phase27-qa.test.mjs) (`4` regression tests covering WCAG 2.5.3 label parity, announcement region, `/search` single `<h1>`, and canonical taxonomy integrity).

---

## 1. CI Coverage vs. Local Browser QA

- **Automated in GitHub Actions CI (`ci-security.yml`):** `npm ci --ignore-scripts`, `npm run lint`, `npm run typecheck`, `npm test` (all `66` unit tests including Phase 24/25/26/27 suites), `npm run build`, `git diff --check`, `verify-owner-catalogue-intake.mjs`, `verify-maison-build.mjs`, `verify-open-access-heritage.mjs`, and live `npm run security:smoke`. Permissions stay strictly `contents: read` with zero deploy steps or secrets.
- **Executed Locally in Phase 27 Scripts (`scripts/phase27/`):**
  - [`audit-media-assets.mjs`](file:///C:/jwellery/atelier-aurelia/scripts/phase27/audit-media-assets.mjs): verifies referenced local assets, fonts, zero external media fetches, and `98` master photos.
  - [`run-phase27-qa.mjs`](file:///C:/jwellery/atelier-aurelia/scripts/phase27/run-phase27-qa.mjs): headless Chrome CDP full route matrix, `axe-core` WCAG 2.2 AA audit, lab LCP/CLS/FCP/resource bytes, 12-viewport responsive sweep, and reduced-motion/keyboard drawer checks. *(Requires local Google Chrome binary; kept local rather than adding heavy browser downloads to CI without owner preference.)*
