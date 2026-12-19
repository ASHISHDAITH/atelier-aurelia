# Phase 28 — Gate J: Search Engine & Public Content Indexing Decision

- **Gate Status (`GATE-20`):** **`PASS WITH LIMITATION`** *(technical SEO & prelaunch lock verified; live search indexing remains closed)*
- **Indexing Release Decision:** **`LOCKED CLOSED (`Disallow: /`, Empty Sitemap)`**

## 1. Four-Factor Release Lock Status ([`lib/indexing-policy.ts`](file:///C:/jwellery/atelier-aurelia/lib/indexing-policy.ts))

| Gate Factor | Current Environment Value | Verification Outcome |
| --- | --- | --- |
| `ATELIER_CANONICAL_ORIGIN` | `""` (defaults to `https://atelier-aurelia.example`) | **BLOCKED** — placeholder fails `isVerifiedCanonicalOrigin()` |
| `ATELIER_ENABLE_HSTS` | `"false"` (or unset) | **BLOCKED** — `isHstsEnabled() === false` |
| `ATELIER_ALLOW_SEARCH_INDEXING` | `"false"` (or unset) | **BLOCKED** — opt-in disabled |
| `ATELIER_PHASE28_LAUNCH_APPROVED` | `"false"` (or unset) | **BLOCKED** — Commercial launch decision is `NO-GO` |

## 2. Metadata, Canonical & Structured Data Audit

- **Live Prelaunch Behaviour:** `/robots.txt` serves `User-Agent: *` / `Disallow: /`; `/sitemap.xml` serves an empty `<urlset>`; `/search` sets `robots: "noindex, follow"`; `/selection`, `/selection/compare`, and `/products/*` 404s set `noindex, nofollow` / `X-Robots-Tag: noindex`.
- **Fake Schema Prevention:** `buildVerifiedProductJsonLd()` returns `null` when `verifiedProducts` is empty (`0` `<script type="application/ld+json">` tags, zero fictional ratings/reviews/offers).
- **Indexing Policy Decision:** Keep all four indexing environment variables in locked prelaunch state until **every** commercial gate passes and the owner issues written launch authorization.
