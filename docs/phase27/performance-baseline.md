# Phase 27 — Performance Lab Baseline & Core Web Vitals Report

**Test Environment:** Headless Chrome CDP (`C:\Program Files\Google\Chrome\Application\chrome.exe`) against warm Next.js `16.4.6` production server (`next start` on `http://127.0.0.1:3027`, Windows `win32 x64`, Node `v26.13.1`, unthrottled local loopback).

---

## 1. Field vs. Lab Core Web Vitals Distinction

- **Field Data (75th percentile real-user data / CrUX / PageSpeed Insights / Search Console):** **`NOT AVAILABLE — DOMAIN / FIELD DATA NOT CONFIGURED`** (no canonical production domain or live traffic telemetry exists).
- **Lab Threshold Targets (Good):** `LCP <= 2500 ms`, `INP <= 200 ms`, `CLS <= 0.1`. Lab interaction timings are reported strictly as local diagnostics and **not** as true field INP measurements.

---

## 2. Measured Baseline vs. Post-Fix Lab Results

| Route & Viewport | Baseline LCP -> Post-Fix LCP | Baseline FCP -> Post-Fix FCP | Baseline CLS -> Post-Fix CLS | Post-Fix TTFB | Post-Fix Transfer (`KB`) |
| --- | --- | --- | --- | --- | --- |
| `/` (`1440x900`) | `1248 ms` -> **`280 ms`** | `784 ms` -> **`280 ms`** | `0` -> **`0`** | `~9 ms` | `334 KB` (`160 KB` JS) |
| `/` (`390x844`) | `168 ms` -> **`88 ms`** | `168 ms` -> **`88 ms`** | `0` -> **`0`** | `~4 ms` | `302 KB` (`151 KB` JS) |
| `/collections` (`1440x900`) | `216 ms` -> **`164 ms`** | `216 ms` -> **`164 ms`** | `0` -> **`0`** | `~6 ms` | `327 KB` |
| `/collections` (`390x844`) | `120 ms` -> **`84 ms`** | `120 ms` -> **`84 ms`** | `0` -> **`0`** | `~7 ms` | `307 KB` |
| `/collections/women` (`1440x900`) | `128 ms` -> **`132 ms`** | `128 ms` -> **`132 ms`** | `0` -> **`0`** | `~8 ms` | `400 KB` |
| `/collections/women` (`390x844`) | `104 ms` -> **`112 ms`** | `104 ms` -> **`112 ms`** | `0` -> **`0`** | `~6 ms` | `401 KB` |
| `/collections/maison` (`1440x900`) | `140 ms` -> **`120 ms`** | `124 ms` -> **`120 ms`** | `0` -> **`0`** | `~8 ms` | `293 KB` |
| `/discover/occasion/wedding` (`1440x900`) | `152 ms` -> **`124 ms`** | `152 ms` -> **`124 ms`** | `0` -> **`0`** | `~14 ms` | `347 KB` |
| `/search?q=diamond` (`1440x900`) | `84 ms` -> **`96 ms`** | `84 ms` -> **`96 ms`** | **`0.4395`** -> **`0`** | `~5 ms` | `250 KB` |
| `/search?q=diamond` (`390x844`) | `72 ms` -> **`68 ms`** | `72 ms` -> **`68 ms`** | `0` -> **`0`** | `~6 ms` | `249 KB` |
| `/selection` (`1440x900`) | `84 ms` -> **`68 ms`** | `84 ms` -> **`68 ms`** | `0` -> **`0`** | `~4 ms` | `270 KB` |
| `/selection/compare` (`1440x900`) | `112 ms` -> **`92 ms`** | `112 ms` -> **`92 ms`** | `0` -> **`0`** | `~22 ms` | `274 KB` |

- **Lab Interaction Diagnostics (Mobile `390x844` Menu Drawer):** Open click latency `123 ms` (`isOpen: true`), Escape close latency `123 ms` (`isClosedAfterEsc: true`), `0` external network requests.
- **Fonts & Local Bundles:** `cormorant-garamond-latin-variable.woff2` (`37,776` B) + `manrope-latin-variable.woff2` (`24,436` B); `0` external font requests; initial JS bundle ~`151–165 KB`.
