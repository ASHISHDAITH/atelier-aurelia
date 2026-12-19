# Phase 14 — Production Toolchain Recovery & Final Verification

**Date:** 2026-12-11  
**Project:** Atelier Aurelia — The House of Light  
**Branch at start and finish:** `feat/phase-4c-private-selection`  
**HEAD at start and finish:** `0e8636159dd24e4b73ff32e73db4557116d5c78f`  
**Staging/commit/push/deploy:** none

## Toolchain recovery

- Node: `v26.13.1`; npm: `11.20.0`; npm registry: `https://registry.npmjs.org/`.
- The primary checkout had a partial `node_modules`: `npm ls --depth=0` reported missing and invalid packages, and the local `eslint`, `tsc` and `next` command shims were absent.
- The current `package.json` and `package-lock.json` root dependency sets agree. The current files were already modified relative to HEAD at the start of this work; they were treated as the protected baseline.
- Initial SHA-256: `package.json` `98A67D0289CFB8A1F679A5350BC1D3957283657315FB0F62BB36C8458A634715`; `package-lock.json` `7BBE4FEFE0289B5AE2CF7CBE6387D508E2B1627AEEFDCADA2863D06187E56E8B`.
- `npm ping` reached the configured registry (PONG, 335 ms). `npm ci` completed, adding 360 packages and auditing 367. The three executable shims now exist and `npm ls --depth=0` exits successfully.
- The post-install lockfile hash is still `7BBE4FEFE0289B5AE2CF7CBE6387D508E2B1627AEEFDCADA2863D06187E56E8B`; no version update or lockfile rewrite occurred.
- Root and lockfile package lifecycle-hook inspection found no `preinstall`, `install`, `postinstall` or `prepare` scripts. npm's `ignore-scripts` setting was `false`.
- npm emitted a deprecation notice for the lockfile-pinned ESLint `9.39.5`. No dependency versions were changed. Full and production-only `npm audit` each reported 0 vulnerabilities.

## Engineering verification

| Check | Actual result |
| --- | --- |
| `npm.cmd run lint` | Passed, exit code 0. |
| `npm.cmd run typecheck` | Passed, exit code 0. |
| `npm.cmd test` | Passed: 35 tests, 0 failures. |
| `npm.cmd run build` | Passed using Next.js 16.4.6/Turbopack; compilation, TypeScript, static generation and finalization completed. 27 pages generated. |
| Font delivery | `app/layout.tsx` uses `next/font/local`; build completed without Google Fonts download warnings. |
| `npm ls --depth=0` | Passed with all root dependencies valid. |
| Full / production `npm audit` | Both reported 0 vulnerabilities. |
| `git diff --check` | Passed; Git printed only existing LF-to-CRLF working-copy notices. |
| Package lock | Initial and final SHA-256 match exactly. |

Build route output includes the home, collection index, all catalogue collection paths (15 canonical entries plus the legacy gifting alias output), search, selection, comparison, product fallback and not-found output. This is build evidence, not an HTTP test.

## Route, media, security and browser result

- Production build output was generated from the primary checkout. The unused-port check found `127.0.0.1:3100` free, and the production server reported ready at `http://127.0.0.1:3100`.
- HTTP/security smoke could not run: requests from the command sandbox to `127.0.0.1:3100` timed out, including after the network permission was granted. Thus the 308 gifting redirect, request headers, HTTP route status, product/collection 404s, image optimizer and media responses remain unverified in this Phase 14 run.
- The Codex isolated browser service timed out during service discovery before opening a tab. No existing Playwright or browser automation package is installed in the project. The user's Edge session was not opened or controlled.
- Build prerender manifest lists `/`, `/collections`, 15 catalogue collection routes, `/collections/gifting`, `/search`, `/selection`, and `/selection/compare`; the live redirect and HTTP status were not inferred from that manifest.
- All 30 application media files exist (19 JPG, 10 MP4, 1 PNG). Fresh SHA-256 comparison against `docs/phase12/media-rights-master-register.csv` matched all 30 rows. This is integrity only; all 30 publication and rights-holder statuses remain `UNKNOWN`.
- Screenshots captured in Phase 14: none. The 16 historical Phase 6 screenshots and three Phase 13 before images remain present and were not relabelled as current evidence.
- Browser console/hydration, keyboard/focus, Axe/accessibility, responsive appearance, and actual playback of AA-0065, AA-0098 and AA-0003 were not verified.

## Code review and safety

- The High Jewellery modifier is only applied when the collection slug is `high-jewellery`; its shade is scoped to that modifier. Its perceived effect, crop and mobile balance still require rendered inspection.
- Mobile announcement, hero-copy and folio containment rules use wrapping, width constraints and gutters in source. Whether any viewport still clips content or overflows horizontally remains a browser check.
- `verifiedProducts` remains empty; no sample products or claims were added.
- No source, asset, package manifest or lockfile edits were made by Phase 14. All existing Phase 6–13 changes and untracked material were preserved. `/photo` and `/recovery` are not tracked; `node_modules`, `.next` and `tsconfig.tsbuildinfo` are ignored.
- Tracked-file checks found no tracked `.env` files, no tracked `photo/` or `recovery/` paths, and no matches for the checked private-key/API-token patterns.
- Initial and final branch/HEAD are identical. Nothing was staged, committed, pushed, merged, rebased, reset or deployed. See final `git status --short --branch` after Phase 14 documentation updates.

### Final Git status

```text
## feat/phase-4c-private-selection...origin/feat/phase-4c-private-selection
 M CHANGELOG.md
 M app/collections/[slug]/page.tsx
 M app/globals.css
 M brain.md
 M docs/media-publication-checklist.md
 M docs/quality-gates.md
 M lib/security-config.ts
 M lib/security.test.mjs
 M package-lock.json
 M proxy.ts
 M scripts/security-smoke-test.mjs
 M task.md
?? .agents/
?? docs/agents/
?? docs/design-refinement/
?? docs/design-skills/
?? docs/design-system/
?? docs/final-release-blockers.md
?? docs/final-remediation-report.md
?? docs/final-verification-matrix.csv
?? docs/launch-readiness-checklist.md
?? docs/phase10/
?? docs/phase12/
?? docs/phase14/
?? docs/phase6-final-qa-report.md
?? docs/phase6/
?? docs/phase7/
?? docs/phase8/
?? docs/phase9/
?? docs/research/
?? docs/skills/
?? skills-lock.json
```

The tracked diff summary at report time was 12 files changed, 408 insertions and 36 deletions. It includes pre-existing user work and documentation updates; it is not a Phase 14-only source diff. Phase 14 added three untracked reports under `docs/phase14/`. The staged diff summary was empty.

## Decision

**Engineering buildability restored; local automated engineering checks passed. Release and visual verification remain OPEN.** See [visual-verification-report.md](visual-verification-report.md) and [remaining-issues.md](remaining-issues.md). Phase 3A remains open, commercial publication remains not cleared, and Phase 4D/5 remain deferred.
