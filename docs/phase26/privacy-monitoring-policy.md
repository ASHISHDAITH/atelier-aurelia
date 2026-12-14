# Phase 26 — Privacy, Telemetry & Error Monitoring Policy

**Monitoring Status:** No external analytics, session replay, advertising pixels, or paid APM/RUM vendors are installed or configured.

---

## 1. Privacy Guarantees Maintained

- **Zero Tracking Pixels or Ads:** `0` third-party analytics SDKs, marketing tags, cookies, or user-profiling identifiers in the codebase.
- **Local Font Delivery:** `Cormorant Garamond` and `Manrope` load exclusively from `/app/fonts/*.woff2`; zero external Google Fonts pings leak visitor IP addresses.
- **Client-Side Selection Only:** `Private Selection` (`lib/selection.ts`) uses browser `localStorage` storing product IDs and schema version only—no PII or server accounts.

---

## 2. Privacy-Safe Production Logging & Monitoring Strategy

| Category | Permitted to Log | Never Log |
| --- | --- | --- |
| **HTTP Edge / Host Logs** | Timestamp, HTTP status (`200`, `308`, `404`, `5xx`), path pathname without full raw query strings, coarse latency | Full raw `?q=` search strings if sensitive, client IP retention beyond host default, cookies, auth headers, `ownerApproval` |
| **Application Errors** | Next.js `error.digest` hash, route segment name, sanitized severity (`error`, `warn`) | Stack traces in public HTML (`app/error.tsx`, `app/global-error.tsx`), local Windows/server filesystem paths, tokens, `.env` values |
| **Retention & Incident Response** | Minimal operational retention (e.g., `14`–`30` days host logs); rotate keys/redeploy immediately on `5xx` anomaly or CSP report spike | Indefinite raw visitor logs or third-party data broker exports |
