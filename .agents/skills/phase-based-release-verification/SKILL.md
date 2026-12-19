---
name: phase-based-release-verification
description: Execute full-stack release gates (lint, typecheck, unit tests, production build, media validators, security checks, backup SHA-256 manifests, and diff hygiene) without weakening thresholds. Use before concluding any phase or reporting readiness.
---

# Phase-Based Release Verification

Run every required verification command post-final-edit and classify launch status strictly from factual observed evidence.

## Trigger & Inputs
Invoke at the end of every phase after all edits are complete and before updating `brain.md`, `task.md`, `CHANGELOG.md`, and completion reports.

## Required Command Gate Sequence
1. `npm.cmd run lint`
2. `npm.cmd run typecheck`
3. `npm.cmd test`
4. `npm.cmd run build`
5. `git diff --check`
6. `node scripts/phase21/verify-phase21-intake.mjs`
7. `node scripts/phase18f/validate-image-coverage.mjs` *(must retain strict 15-distinct-image threshold — never weaken or suppress failures)*
8. `node scripts/phase18f/verify-maison-build.mjs`
9. `node scripts/phase18f/verify-open-access-heritage.mjs`
10. Security smoke test against a running build (`scripts/` security smoke validator).

## Evidence Classification Standard
Tag every deliverable explicitly:
- **COMPLETED & VERIFIED**
- **COMPLETED (NOT INDEPENDENTLY VERIFIED)** *(e.g. local backup exists, offsite physical storage unverified)*
- **BLOCKED (MISSING EVIDENCE)** *(e.g. image coverage < 15, UNKNOWN rights)*
- **REQUIRES OWNER ACTION** / **REQUIRES EXTERNAL ACCESS**
- **REJECTED**

## Output Format
- Command exit-code ledger + classification table + exact Git branch/HEAD check confirming zero prohibited `git add`/commit/push/clean/reset actions occurred.
