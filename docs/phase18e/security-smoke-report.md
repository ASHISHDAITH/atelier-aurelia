# Phase 18E security smoke report

**Result: PASS for the existing local smoke procedure; this is not production security approval.**

Executed `npm.cmd run security:smoke` with `SECURITY_BASE_URL=http://127.0.0.1:3010` against the expected production build. Captured exit code: `0`.

Exact test output:

```text
Security smoke checks passed: route 404s, redirect handling, escaped search, image allowlist, local media, and response headers.
SECURITY_SMOKE_EXIT=0
```

The procedure checked required response headers and report-only CSP, no HSTS before HTTPS, disabled `x-powered-by`, route and product 404s, the gifting alias redirect, traversal-like collection input, redirect-like query input, escaped search text, query length bounds, optimizer allowlisting, and HEAD delivery/type of the configured local image and AA-0065 video.

The separate process returned exit 0 within the same PowerShell command context. Edge and independent shell processes could not reach that command host listener. This pass does not establish deployment configuration, HTTPS/HSTS, CSP enforcement, abuse protections, or full production security approval.

