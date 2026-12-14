# Phase 17 — Route Verification Report

- Source inventory: 51 discovery routes; duplicate paths and taxonomy validation issues: 0.
- Discovery routes: 51 passed / 0 failed.
- Core, canonical collection, alias, redirect and invalid-path assertions: 28 passed / 0 failed.
- All 51 discovery route checks include response status, title, canonical, heading/content markers, mapped related paths and result.
- Current Edit page titles are distinct (· The Current Edit); the test expected metadata now matches the route's generated title.
- The currentEdit casing alias returns 200 and declares the canonical hyphenated URL.

## Invalid discovery route behavior

Two unknown discovery routes returned HTTP 200 together with the not-found page heading and obots=noindex. This is Next.js streamed 
otFound() behavior: the framework documents that streamed responses retain HTTP 200 after headers are sent. A malformed extra-segment route returned HTTP 404. Unknown collection and product routes returned HTTP 404 through the existing proxy allowlist. See [Next.js status-code behavior](https://nextjs.org/docs/app/api-reference/file-conventions/loading#status-codes).

The CSVs include every route and the associated route data. discovery-routes.csv records expected titles, descriptions, canonical URLs, related routes, mapped collection relationships, editorial asset IDs and edition date.

The /collections/gifting alias returned HTTP 308 with Location /collections/gifts.
