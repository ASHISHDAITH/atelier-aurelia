# Phase 26 — CI Security & Release Gates

**Workflow File:** [`.github/workflows/ci-security.yml`](file:///C:/jwellery/atelier-aurelia/.github/workflows/ci-security.yml)

---

## 1. Workflow Architecture & Least-Privilege Controls

- **Triggers:** `push` (`main`, `feat/**`) and `pull_request` (`main`).
- **Permissions:** Strictly `permissions: contents: read`. No write permissions, deploy tokens, or cloud secrets required.
- **Pinned Immutable Third-Party Actions (Verified via `git ls-remote`):**
  - `actions/checkout@11bd71901bbe5b1630ceea73d27597364c9af683` (`v4.2.2`)
  - `actions/setup-node@49933ea5288caeca8642d1e84afbd3f7d6820020` (`v4.4.0`)
- **Install Discipline:** `npm ci --ignore-scripts` prevents unexpected lifecycle script execution during dependency install.

---

## 2. Automated Verification Stages in CI

1. ESLint (`npm run lint`) and TypeScript (`npm run typecheck`).
2. Full Node test suite (`npm test` — catalogue contract, discovery, selection, security, backup manifest, and indexing gate tests).
3. Production build (`npm run build`).
4. Git whitespace & conflict marker check (`git diff --check`).
5. Phase 24 private intake boundary verifier (`scripts/phase24/verify-owner-catalogue-intake.mjs`).
6. Heritage integrity checks (`verify-maison-build.mjs`, `verify-open-access-heritage.mjs`).
7. Live local server smoke verification (`npm run start` + `npm run security:smoke` verifying CSP, COOP/CORP, MIME/frame headers, `404` routes, `/collections/gifting` `308`, XSS escaping, `_next/image` allowlist, `robots.txt`, and `sitemap.xml`).

*Note: `validate-image-coverage.mjs` retains its strict `80`-finding media blocker locally until Phase 23/media acquisitions resolve; CI executes non-secret, deterministic repository checks without deploying or publishing.*
