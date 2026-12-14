# Phase 28 — Gate I: Performance, Accessibility & Site QA Revalidation

- **Accessibility (`GATE-18`):** **`PASS`**
- **Performance (`GATE-19`):** **`PASS WITH LIMITATION`** *(Lab metrics pass Core Web Vitals targets; real-user `75th`-percentile CrUX field telemetry unavailable without production domain/traffic)*

## 1. Revalidated Automated Quality & Browser Results

Re-executed directly on rebuilt production artifacts (`BUILD_ID = 1hkLBjHSZuK2vblwbGJUh`, `85` App Router build entries) using [`scripts/phase27/run-phase27-qa.mjs`](file:///C:/jwellery/atelier-aurelia/scripts/phase27/run-phase27-qa.mjs) and [`scripts/phase27/audit-media-assets.mjs`](file:///C:/jwellery/atelier-aurelia/scripts/phase27/audit-media-assets.mjs):

| Verification Dimension | Observed Result | Source Evidence |
| --- | --- | --- |
| **Route Inventory & Internal Links** | `77` distinct routes (`0` route defects); `71 / 71` internal links (`linkProbeErrors: []`) | `docs/phase27/route-inventory.csv` |
| **12-Viewport Responsive Matrix (`1920px`–`320px`)** | `60 / 60` checks pass (`0` overflows, `0` broken visible images, `0` console errors, `0` failed requests) | `run-phase27-qa.mjs` |
| **WCAG 2.2 Level AA (`axe-core`)** | **`0`** violations across **`16`** desktop (`1440x900`) & mobile (`390x844`) scans across `8` page types | `docs/phase27/accessibility-audit.md` |
| **Keyboard Navigation & Reduced Motion** | `<dialog>` opens (`124 ms`), traps focus safely, closes via `Escape` (`124 ms`) returning focus to `BUTTON.mobile-menu-toggle`; hero `<video>` unmounted under `prefers-reduced-motion: reduce` | `run-phase27-qa.mjs` |
| **Lab Core Web Vitals (`16` Chrome traces)** | **`CLS = 0`** across all `16` scans; Desktop `/` `LCP = 368 ms`, Mobile `/` `LCP = 184 ms`, all other `14` route scans `LCP 80–252 ms`; payloads `249–401 KB` | `docs/phase27/performance-optimization-report.md` |
| **Field Telemetry (`CrUX` p75)** | **`NOT AVAILABLE — DOMAIN / FIELD DATA NOT CONFIGURED`** | — |
