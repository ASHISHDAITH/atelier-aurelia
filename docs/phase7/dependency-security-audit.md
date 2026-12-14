# Dependency Security Audit

**Date:** 2026-12-10  
**Status:** BLOCKED for vulnerability advisories; installed dependency tree inspected.

## Registry and connectivity

Configured registry: https://registry.npmjs.org/

Command: npm ping --fetch-timeout=8000 --fetch-retries=0  
Result: failed, exit code 1. npm reported ENOTFOUND while resolving registry.npmjs.org for https://registry.npmjs.org/-/ping.

## Vulnerability audit attempts

| Command | Result |
|---|---|
| npm audit --json | BLOCKED, exit code 1. Registry advisory endpoint failed with ENOTFOUND at https://registry.npmjs.org/-/npm/v1/security/advisories/bulk. No current advisory result was obtained. |
| npm audit --omit=dev | BLOCKED, exit code 1. Registry advisory endpoint failed with ENOTFOUND. No production-only advisory result was obtained. |

These failures do not mean zero vulnerabilities. Prior audit reports are historical and are not substituted for a fresh result.

## Dependency tree

Command: npm ls --all --json in C:\jwellery\phase4a-baseline, the synchronized QA checkout.  
Result: exit code 0; npm returned an installed dependency tree. This records dependency installation consistency only; it does not resolve advisory status. The project checkout itself remains the source of truth and was not modified by these commands.

No dependency changes, blanket updates, or package installations were made. No remediation is proposed without current advisory data. Retry both audit commands when registry DNS/network access is restored and save full output, including package path, severity, affected range and available fix.
