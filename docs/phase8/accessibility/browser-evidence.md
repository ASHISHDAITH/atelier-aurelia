# Browser Evidence

**Date:** 2026-12-10  
**Verified origin:** http://127.0.0.1:3100/  
**Served build:** fresh Next.js production build from C:\jwellery\phase4a-baseline, synchronized to the current tracked source plus the preserved Phase 6 contrast correction and updated Phase 8 lockfile. The app/globals.css hashes in QA and project checkouts matched.

## Observed in Edge

- Edge address bar showed 127.0.0.1:3100.
- Page title: Atelier Aurelia — The House of Light.
- Homepage rendered, and the accessibility tree contained a skip link, header, named primary navigation, main landmark, H1, and image alternatives.
- The production server was local-only and was stopped after the browser interaction ended.

## Other HTTP evidence

The existing security smoke suite passed against this local production build. A separate HTTP check recorded 20 canonical route responses (all 200), two invalid-route 404 responses, and 30 public-media HEAD responses (all 200) in http-route-and-media-checks.json.

These HTTP checks are not a replacement for browser console, network-panel or manual accessibility review.

## Not captured

The user stopped Computer Use with the physical Escape key before keyboard testing. No new screenshot was saved, and no console errors, hydration warnings, failed browser requests, video playback, focus restoration, Axe result, or complete visual/accessibility sign-off is claimed.
