# Phase 18 — Future Field Performance Measurement Plan

Field performance is **unavailable** until an authorized staging/production origin and real-user measurement source exist. Local build, HTTP timing and video byte-range checks are not field data.

1. Obtain release-owner approval for a real HTTPS origin and privacy review before adding instrumentation.
2. Prefer aggregate Chrome UX Report (CrUX) data when the site has sufficient public data; do not collect user identifiers for it.
3. If first-party RUM is needed, collect only Core Web Vitals (LCP, INP, CLS), coarse device/route groups and sampling metadata. Avoid IP retention, full URLs/query strings, user IDs, form contents, precise location and cross-site identifiers.
4. Disclose measurement, obtain any consent required by applicable law/policy, set a short retention period, restrict access and publish aggregate percentiles only.
5. Capture p75 LCP/INP/CLS by mobile/desktop and route class across a representative window after launch; compare to current Google thresholds at that time.
6. Keep test data separate from production data and document browser mix, sample size, date window and missing-data limitations. Do not claim a pass without sufficient real-user samples.

No analytics package, third-party endpoint or instrumentation was added in Phase 18.
