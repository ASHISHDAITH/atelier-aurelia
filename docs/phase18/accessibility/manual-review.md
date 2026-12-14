# Phase 18 — Accessibility Manual Review

**Status: NOT TESTED in a rendered browser.** No manual keyboard, screen-reader or WCAG-conformance claim is made.

The existing `axe-core` package is present locally, but no compatible rendered browser session was available. The isolated browser could not connect to the local server. No Axe scan ran; therefore `axe-results.json` is intentionally absent. A fresh scan should be run after the user confirms the page loads in Edge or another approved local browser.

| Check | Status | Needed evidence |
| --- | --- | --- |
| Tab and Shift+Tab order; visible focus; skip link | Pending | User-led keyboard review on homepage, collections, search and selection. |
| Desktop/mobile menu open, close, Escape and focus restoration | Pending | Record trigger, focus return and scroll behavior. |
| Link purpose, button names, form labels, heading order and landmarks | Pending | Inspect rendered pages and assistive-technology tree. |
| Image alternatives and video controls | Pending | Review actual visual and control state. |
| Empty-result and empty-selection announcements | Pending | Test with Narrator or another installed screen reader. |
| Contrast, text scaling, zoom and reflow | Pending | Review at required widths and zoom. |
| Reduced motion and data saver | Pending | Verify actual motion/video behavior. |
| Fresh Axe scan | Pending | Record violations, passes, incomplete checks, rule IDs, impact and affected elements. |
| Windows Narrator / screen reader | Pending | Record tool/version and tested routes. |

The Phase 6/Phase 14/Phase 17 automated results are historical and do not replace this review. Axe alone would not establish WCAG conformance.
