# Phase 15 — Manual Browser QA, Accessibility & Visual Acceptance

**Overall status: BLOCKED pending user-led confirmation and Edge evidence.**

## Preservation

- Starting branch: `feat/phase-4c-private-selection`.
- Starting HEAD: `0e8636159dd24e4b73ff32e73db4557116d5c78f`.
- Existing Phase 6–14 work, the Phase 13 High Jewellery shade, homepage mobile containment, gifting alias correction, npm files, skills and historical screenshots were preserved.
- No Edge automation, staging, commit, push, merge, rebase, reset, deployment, media modification or rights-register edit was performed.

## Stage 0 result

Phase 14 had produced `.next/BUILD_ID` `wEY3tcL5CBjIyjtgjGHLR`. The current Codex execution session launched the production start script from this project root on port 3100 and Next printed `Ready` with `http://127.0.0.1:3100`. The command environment cannot enumerate the Windows listener/PID, and HTTP requests to loopback time out. The user must manually confirm in Edge that this exact URL loads before it is treated as verified. Details: `browser/server-verification.md`.

## User handoff

Codex must not operate the user's browser. In Edge, open a **new tab** and enter `http://127.0.0.1:3100`; verify the address bar and page. Use F12 for DevTools. In device emulation, set each requested viewport and 100% zoom. Capture genuine screenshots using Edge DevTools' Command Menu (`Ctrl+Shift+P`, then choose a capture screenshot command) or Windows Snipping Tool; save PNGs in `docs/phase15/evidence/screenshots/`. Review Console and Network after reloading each priority route. Do not restore old tabs or browser sessions.

If the page loads, provide the requested screenshots plus browser/version, viewport, routes visited, console/network errors, keyboard results, and video playback observations. If it does not load, provide the exact Edge error page and address bar; do not start a second server without confirming port state.

## Evidence status

- Routes and redirect: NOT TESTED over HTTP.
- Responsive views and screenshots: NOT TESTED; zero Phase 15 screenshots captured.
- High Jewellery shade and mobile containment: source reviewed in Phase 14; rendered result NOT TESTED.
- Navigation, search, selection, keyboard, focus and skip link: NOT TESTED in browser.
- Videos AA-0065, AA-0098 and AA-0003: NOT TESTED in browser.
- Console/network/hydration: NOT TESTED.
- Manual accessibility: NOT TESTED. Axe availability not checked; no scan ran and no `axe-results.json` is claimed.
- Phase 14 engineering checks remain the latest automated evidence; no application code changed in Phase 15.

## Release decision

**Do not accept visual QA or close Phase 3A. Commercial publication remains blocked.** All 30 media rights statuses are still UNKNOWN; independent backup of 98 original files, restore verification and authorized field-performance evidence remain open. Phase 4D and Phase 5 remain deferred.
