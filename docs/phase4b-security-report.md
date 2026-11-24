
## Phase 4B Security Audit — 2026-11-24

Branch: `feat/phase-4b-security`, based on Phase 4A commit `dacda8b`.

### Scope and exposure

At audit time this was a static/editorial storefront prototype. It has no accounts, API routes, payment or booking flow, database, persistent user input, or third-party integrations. The product catalogue is empty. Product and collection content is local code/data. Search input is bounded to 80 characters and displayed through React's normal escaping. No `dangerouslySetInnerHTML`, dynamic `eval`/Function, open redirect, arbitrary filesystem access, or remote fetch sink was found in app code. Environment references are limited to the local smoke-test base URL; no credential-like environment value or tracked secret file was found. Tracked-path inspection found no `.env*`, private key, `photo/`, `recovery/`, or `node_modules/` paths.

### Changes

- Centralized response controls in `lib/security-config.ts`: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, a restricted `Permissions-Policy`, and report-only CSP.
- Disabled `X-Powered-By`; restricted Next local image optimization to `/media/**` with no query string.
- Enforced a canonical collection slug allowlist and an explicitly empty published-product slug allowlist in `proxy.ts`. Unknown/nested paths return explicit 404 with `noindex` and security headers. This avoids a status ambiguity observed when streamed not-found UI returned 200.
- Added route/facet/media security regression tests and `npm run security:smoke`, which uses only built-in Node APIs.

### Dependency review

| Check | Actual result |
|---|---|
| `npm ls --all --parseable` | Exit 0; 367 package entries, no invalid/missing dependency error. |
| `npm audit` | Exit 0; 0 advisories at all severity levels. |
| `npm audit --omit=dev` | Exit 0; 0 advisories at all severity levels. |
| Dependency changes | None; `package-lock.json` unchanged. |

### Verification

| Check | Actual result |
|---|---|
| `npm.cmd run lint` | Passed. |
| `npm.cmd run typecheck` | Passed. |
| `npm.cmd test` | 18 passed, 0 failed. |
| `npm.cmd run build` | Passed; Next generated 25 static pages and partial-prerender outputs. |
| `npm.cmd run security:smoke` | Passed against the production server: security headers, canonical/unknown routes, bounded and escaped search input, redirect-like query, image optimizer restrictions, and local image/video delivery. |
| Headless browser CSP observation | 17 inline-script policy notices, all explicitly report-only; 0 other page-console entries. No report collector exists. |
| Source maps | No `.map` files found in generated `.next/static` output. |
| Diff hygiene | `git diff --check` passed before commit. |

The checks/build/smoke test ran in the clean archive checkout used for Phase 4A because the primary checkout has a previously recorded Windows `EPERM` issue with its installed SWC binary. The source and lockfile under test matched the audited worktree changes. The application is not presented as penetration-tested, and an automated smoke test cannot establish absence of all vulnerabilities.

### CSP and deployment controls

The report-only policy defaults resources to same-origin, rejects objects and framing, limits base/form actions, allows same-origin scripts and connections, inline styles, data/blob images, and same-origin fonts/media. A real headless browser generated 17 inline Next bootstrap notices under this policy. They do not block the page because the header is report-only. The policy is deliberately not enforced until a nonce-capable rendering strategy is designed and its compatibility with the current Cache Components/PPR/static routes is verified. Do not add `unsafe-eval` to silence the notices.

HSTS was not set: the configured canonical URL is still reserved `.example`, and deployment HTTPS/domain behavior is not established. Configure HSTS only on the HTTPS deployment after confirming all intended subdomains can remain HTTPS-only. Review CSP again when external analytics, video, or commerce services are introduced.

### Residual project and release gates

- Desktop and mobile manual visual review and genuine screenshots.
- Keyboard/focus behavior, browser console/network review, and real-browser video playback.
- Usage rights and applicable model/property releases for all 27 selected app media files remain UNKNOWN.
- Independent physical backup of original recovered media remains pending; the private GitHub source backup does not contain the original recovery folders.
- Real HTTPS domain and deployment-specific HSTS configuration.
- CSP nonce architecture and enforcement decision.

Phase 3A remains open. No Phase 4C/4D work was started. No push or merge was performed.
