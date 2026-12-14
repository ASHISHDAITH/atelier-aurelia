# Dependency Audit Report

**Audit date:** 2026-12-10  
**Checkout used:** C:\jwellery\phase4a-baseline, the synchronized QA checkout. Its package.json and starting package-lock.json matched the project before remediation.  
**Final status:** PASS — full and production-only npm audits report zero vulnerabilities after the reviewed lockfile fix.

## Before remediation

Registry connectivity succeeded using the authorized elevated npm session. Initial npm audit found two vulnerable dependency groups, both development-only transitive dependencies:

| Package | Installed | Severity | Advisory / affected range | Dependency path | Production? | Fix |
|---|---|---|---|---|---|---|
| cross-spawn | 7.0.6 | Critical package group (one critical and two high advisories) | GHSA-ghv9-86vm-4v8m, command injection on Windows when spawning batch files, >=7.0.0 <7.1.0; GHSA-m6qr-m48x-3xhh, argument injection on Windows via backslashes before a quote, >=7.0.4 <7.1.0; GHSA-w3gc-668g-rf8f, command injection when command is not a plain program/path, >=7.0.0 <7.1.1 | eslint -> cross-spawn, node_modules/cross-spawn | No; package-lock marks it dev | 7.1.2 available |
| minimatch | 11.0.9 | Low | GHSA-3924-r96c-gp9w, shared matcher cache key weighting bypass, >=11.0.6 <=11.0.9 | eslint-config-next -> typescript-eslint -> @typescript-eslint/typescript-estree -> minimatch, nested path node_modules/eslint-config-next/node_modules/typescript-eslint/node_modules/minimatch | No; package-lock marks it dev | 11.0.12 available |

Before remediation, npm audit --omit=dev reported zero vulnerabilities. The exact before/fix/fresh JSON outputs are stored beside this report.

## Reviewed remediation

npm audit fix --dry-run --json proposed exactly two changes, no package additions/removals, and no direct dependency changes:

- cross-spawn 7.0.6 -> 7.1.2.
- nested minimatch 11.0.9 -> 11.0.12.

Applied only those compatible transitive lockfile resolutions. package.json remains byte-identical. A structural comparison found only those two package entries changed in package-lock.json. No blanket update or major upgrade was run.

## After remediation

- npm audit: exit 0; 0 info, 0 low, 0 moderate, 0 high, 0 critical.
- npm audit --omit=dev: exit 0; 0 vulnerabilities.
- npm ls --all: exit 0; 367 dependency entries.
- ESLint: passed.
- TypeScript: passed.
- Automated tests: 35 passed, 0 failed.
- Production build: passed; 27 route outputs generated.
- Security smoke: passed.
- HTTP regression: 20/20 expected routes 200; two invalid routes 404; 30/30 public media HEAD requests 200.

Captured outputs:
- npm-audit.json and npm-audit-production.json (before fix).
- npm-audit-fix.json (applied npm audit fix --json output; the dry-run proposal was reviewed but not separately saved).
- npm-audit-after.json and npm-audit-production-after.json.
- npm-ls-all.json and npm-ls-all-after.json.

No dependency changes beyond the two listed lockfile entries were made.

