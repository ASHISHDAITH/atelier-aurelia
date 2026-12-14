# Phase 18D runtime verification

**Status: BLOCKED — execution shell and actual Edge are not on a reachable local-server path.**

## Build identity

- Branch: `feat/phase-4c-private-selection`
- HEAD: `0e8636159dd24e4b73ff32e73db4557116d5c78f` (unchanged)
- Fresh production build: `npm.cmd run build` succeeded; Next.js `16.4.6`; final `.next/BUILD_ID` is `C0-4rImzOIcIMiAKEZOCR`; 83 static/prerendered pages generated.
- Existing routes are represented in the build. Source route inventory reports 51 discovery journeys, 15 collections, zero taxonomy issues and zero verified products.

## Local process attempts

- Port 3008 was checked for a listener and the reported old PID 34864; no process row or PID was visible. Starting Next on `127.0.0.1:3008` then returned `EADDRINUSE`. `netstat` showed no usable PID row, and `Get-CimInstance Win32_Process` returned “Access to a CIM resource was not available to the client.” No unknown process was terminated.
- Port 3009 had no listener and failed a TCP connection test before startup. The freshly built app printed `Ready` on `127.0.0.1:3009` (Next 16.4.6). That command session did not expose an OS PID or listener to `Get-NetTCPConnection`/`netstat`. Shell HTTP timed out. The known session started by this task was stopped after Edge proved it could not reach it.
- The actual Microsoft Edge app was discovered. A temporary InPrivate window navigated to `http://127.0.0.1:3009` and displayed “took too long to respond.” The temporary window was closed; the user's existing Edge window was left untouched. This is a genuine failed reachability check, not a website screenshot or visual pass.

## Automated and asset checks

| Check | Result |
| --- | --- |
| ESLint | PASS, exit 0 |
| TypeScript | PASS, exit 0 when run after build completion; an overlapping initial run raced Next's generated `.next/types` and is superseded by the clean rerun |
| Full Node suite | PASS, 39/39 |
| Production build | PASS, 83 pages, build ID above |
| `git diff --check` | PASS; existing CRLF notices only |
| Route source inventory | PASS, 51 journeys, 15 collections, zero taxonomy issues, 0 products |
| App media register | PASS, 30/30 paths exist and SHA-256 matches; 30/30 rights UNKNOWN |
| AA-0065 `ffprobe` | H.264 1920×1080, 8.165021 s, average rate 2,790,000/237,311 (~11.752 fps), AAC stereo |
| Security smoke | NOT VERIFIED. Initial run tried `127.0.0.1:3005` and failed `ECONNREFUSED`; an environment-reachable production server was unavailable. |
| Browser Console / Network / route responses | NOT VERIFIED; Edge could not reach the build. |
| Actual video playback | NOT VERIFIED; no video element or successful request was available in Edge. |

## Owner-host continuation

In Windows PowerShell from `C:\jwellery\atelier-aurelia`, run the fresh built server directly on the same desktop as Edge after checking that the chosen port is free. If 3008 remains unavailable, use another confirmed free loopback port (for example 3010) and record the actual PID/command line and `BUILD_ID`. Keep the server alive, then open that exact `http://127.0.0.1:<port>` in Edge. Capture genuine screenshots and finish the checklist in `browser-evidence-index.md`. Do not change firewall rules or terminate an unknown listener.
