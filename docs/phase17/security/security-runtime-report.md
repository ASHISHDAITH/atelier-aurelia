# Phase 17 â€” Security Runtime Report

Existing `scripts/security-smoke-test.mjs` ran against `http://127.0.0.1:3005` in this PowerShell session. Exit code: 0.

``
Security smoke checks passed: route 404s, redirect handling, escaped search, image allowlist, local media, and response headers.
``

The direct runtime assertions from this session are:

## Response headers

- permissions-policy - expected camera=(), microphone=(), geolocation=(), payment=(); actual camera=(), microphone=(), geolocation=(), payment=(); PASS
- x-frame-options - expected DENY; actual DENY; PASS
- x-content-type-options - expected nosniff; actual nosniff; PASS
- referrer-policy - expected strict-origin-when-cross-origin; actual strict-origin-when-cross-origin; PASS
- content-security-policy-report-only - expected default-src 'self'; frame-ancestors 'none'; actual default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; media-src 'self'; connect-src 'self'; PASS

## Image optimizer

- Known local image optimizer - HTTP 200, PASS
- Optimizer rejects non-media path - HTTP 400, PASS

## Route boundaries

Unknown discovery dimensions/slugs, malformed discovery paths, unknown collections and products were tested without following redirects. Full records are in `routes/route-verification.csv`. The product catalogue count reported by source is 0.
