# Phase 4C — Private Selection and Comparison

Date: 2026-11-24
Branch: `feat/phase-4c-private-selection`
Base: `feat/phase-4b-security` at `773cac4`

## Outcome and catalogue boundary

The six-piece private selection tray, selection page, and side-by-side comparison route are implemented. The production `verifiedProducts` array remains empty. No synthetic catalogue entry was added, and all synthetic records exist only inside `lib/selection.test.mjs`.

Product controls are rendered only for product cards and product detail pages whose records have passed the existing active-record validation and whose primary image has an approved rights-cleared media relationship. Editorial reference cards, collection heroes, gift packaging, and Maison imagery are never passed to the selection control. Persisted IDs are revalidated against the server-provided active product set before being shown or compared.

With today's empty catalogue, `/selection` shows an editorial empty state and `/selection/compare` explains that at least two verified products are needed. There is no public demo product data. The populated tray, six-item UI, and populated comparison cannot be demonstrated against production data until verified records are approved.

## State and persistence

`lib/selection.ts` owns the deterministic selection and comparison logic. The only persisted payload is:

```json
{"version":1,"productIds":["stable-product-id"]}
```

The key is `atelier-aurelia:private-selection:v1`. State is limited to six unique IDs in selection order. Duplicate, stale, invalid, unpublished, malformed, unsupported-version, oversized, and excess entries are discarded. Storage reads and writes are guarded; unavailable storage leaves the interaction in memory for the current page session. The app subscribes to the browser `storage` event to update from other tabs.

The server renders the provider with an empty initial client state; the browser reads storage after hydration. Persistence is gated until that read completes, so an empty server snapshot is not written over existing browser selections. The browser value is unencrypted and user-controlled. Only IDs are written; no customer identity/contact data, notes, tokens, or copied product records are persisted. No API, cookie, account, database, analytics, or third-party service was added. The page tells visitors the selection stays on this browser and is not sent to Atelier Aurelia.

## Tray and comparison

- The desktop header and mobile navigation offer `Selection · n/6`.
- The closed-by-default tray uses a native modal `<dialog>` with Escape dismissal, browser-managed focus containment, explicit opener focus restoration, remove actions, clear selection, a compare action, and a polite live status region.
- A seventh unselected Add action is disabled with an adjacent explanatory message. Reaching six announces that the selection is full; an existing selected piece can still be removed.
- `/selection` displays selected cards and actions, or the empty state with a return-to-collections link.
- `/selection/compare` requires at least two current active records and renders up to six columns in a semantic table. The scrollable comparison region confines horizontal scrolling to itself; row labels remain sticky where supported. Removing an item updates the same selection state and returns to the comparison empty state if fewer than two remain.
- Compared fields are name, SKU, audience, jewellery type, verified material/purity, gemstone/grade/weight/certificate, evidenced specifications, occasions, verified public price, availability, and an approved product image. Missing data is shown as “Not provided”; null price is not zero; zero price is displayed as zero; unavailable and unknown availability are distinct. No ranking or inferred visual facts are used.
- The existing catalogue schema has explicit `unknown` and `unavailable` availability states, which remain separate in display. It has no explicit “not applicable” state for optional material/specification groups, so no N/A value is inferred; absent optional facts are labelled “Not provided”.

## Accessibility and responsive implementation

Source review confirms labelled controls, text labels rather than icon-only actions, `aria-pressed` selected state, polite status announcements, disabled-capacity explanation, native modal dialog behavior, focus indication, semantic table header scopes, a named keyboard-scrollable comparison region, and reduced-motion-compatible styling (no new motion was introduced). The layout defines drawer/table behavior for mobile and desktop. This is an implementation review, not a WCAG audit or certification.

Manual browser testing at 320, 360, 390, 430, 768, 1024, 1440, and 1920px was not completed. Edge automation was stopped because the computer-use tool could not determine the current browser URL with enough confidence to proceed. No screenshot was fabricated. Keyboard focus, live announcements, mobile drawer interaction, overflow, disabled storage, cross-tab behavior, and populated compare views therefore still need manual verification. Some of those flows cannot be exercised against live data until verified products exist.

## Security, routes, and performance

Phase 4B headers, CSP report-only policy, local image restrictions, route allowlists, and search controls were preserved. Selection routes do not alter published route allowlists or add a data endpoint. Production HTTP checks confirmed `/selection` and `/selection/compare` return 200 with security headers; unknown product and collection routes remain 404 with security headers. The Phase 4B production `security:smoke` suite also passed.

No dependency or package-lock changes were made. No gallery is loaded for the tray: the root boundary passes only currently validated products and one approved primary image each. That boundary is empty today. The global provider and tray add a small client-side feature boundary/sitewide component code; no formal bundle or Lighthouse measurement was taken for Phase 4C, so no zero-impact claim is made. Phase 4A image sizing, eager LCP image behavior, local fonts, and video loading rules remain unchanged.

## Verification

| Check | Result |
|---|---|
| `npm.cmd run lint` | Passed in clean Phase 4A verification checkout. |
| `npm.cmd run typecheck` | Passed in clean verification checkout. |
| `npm.cmd test` | 35 passed, 0 failed (18 existing + 17 selection tests). Fixtures are test-only. |
| `npm.cmd run build` | Passed; Next generated 27 static/prerender outputs including `/selection` and `/selection/compare`. |
| `npm.cmd run security:smoke` | Passed against the production server. |
| Route status/header assertions | `/selection` 200; `/selection/compare` 200; unknown product and collection routes 404. All four returned `X-Content-Type-Options: nosniff` and report-only CSP. |
| Phase 4B protections | Security smoke assertions passed; product/collection allowlists, image optimizer restrictions and shared response headers remain in place. |
| Browser visual QA | Not completed. CUA declined browser inspection; no screenshots were captured. |
| `git diff --check` | Passed on the final staged diff before commit. |

The primary worktree has no working ESLint executable because the previous Windows `EPERM` dependency installation issue left its `node_modules` unusable. Checks/build ran in `C:\jwellery\phase4a-baseline`, the clean dependency checkout used during Phase 4A. The implementation files and security configuration were copied there from this branch before verification.

## Remaining gates and extensions

- Manual responsive visual review and genuine screenshots, including empty states and comparison scroll behavior.
- Keyboard/focus restoration, screen-reader status, localStorage-disabled and cross-tab browser tests.
- Populate the active list only after product facts and image rights evidence satisfy the existing publication validator.
- Phase 3A desktop/mobile QA, media rights and releases for all 27 media files, and independent backup of original recovered media remain open. Phase 3A is not closed.
- No Phase 4D concierge backend, Phase 5 accounts, checkout, booking, or payments were started.

Future verified products can use the current stable-ID API without changing browser persistence. The client boundary should continue to receive only verified active records and one rights-cleared thumbnail each; persisted IDs must always be revalidated against the current active catalogue.
