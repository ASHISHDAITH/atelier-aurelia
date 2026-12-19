# Phase 18F.3 — Homepage acceptance recovery

**Result: LAUNCHER REPAIRED; OWNER-DESKTOP SERVER AND EDGE ACCEPTANCE BLOCKED FROM THIS CODEX EXECUTION.**

## Project identity and preservation

| Item | Before | After |
| --- | --- | --- |
| Branch | `feat/phase-4c-private-selection` | `feat/phase-4c-private-selection` |
| HEAD | `0e8636159dd24e4b73ff32e73db4557116d5c78f` | `0e8636159dd24e4b73ff32e73db4557116d5c78f` |
| Production build ID | `rrdfI2ZGBB8ALMUVSmv24` | `rrdfI2ZGBB8ALMUVSmv24` |

The extensive dirty working tree listed at task start was preserved. The launcher was untracked before and remains untracked as a replacement; no existing app, media, catalogue, Maison, or licensing files were changed. No stage, commit, push, merge, or deployment occurred. A full readable preflight status snapshot is in `phase18f3-preflight-status.txt`.

## Launcher repair

Replaced fixed-port selection with an IPv4 loopback `TcpListener` bound to port `0`, followed by a `netstat -ano -p tcp` check. The launcher has at most five fresh-port attempts, never frees unknown ports, and starts the existing Next.js production build with `Start-Process -PassThru`.

For each launch, it captures the returned PID and process start time, checks that the PID remains a Node process, and requires netstat's LISTENING PID for the exact port to match the launched PID. It only stops a failed attempt when PID, Node process name, and captured start time still match that attempt. It does not use CIM command-line inspection for ownership.

Build validation requires exact local `BUILD_ID`, HTTP 200, the exact page title, the expected ID in uncached homepage HTML, no previous ID in that HTML, and HTTP 200 for `/_next/static/<buildId>/_buildManifest.js` whose response hash equals the local build-specific manifest. Edge is launched only after all server checks pass.

Logs are written beneath `%LOCALAPPDATA%\Temp\AtelierAurelia-Phase18F\`, with a session log and per-attempt stdout/stderr files.

## Launch attempt from Codex

PowerShell 5.1 and PowerShell 7.7 both parsed the replacement launcher with zero errors. The exact local build ID matched, and the expected local Next.js manifest file existed.

The launcher tried five distinct OS-assigned ports. Each `Start-Process` returned a live Node PID and start time, but no matching LISTENING row or TCP connection appeared before the 30-second deadline. Each process was still the same Node process at timeout, so the launcher stopped only that attempt using its captured PID and start time, then retried. No unknown process was stopped.

| Attempt | Dynamic port | Started PID | Result |
| ---: | ---: | ---: | --- |
| 1 | 54825 | 31976 | No listener/TCP before timeout; own process stopped after PID/start-time check |
| 2 | 56481 | 25976 | No listener/TCP before timeout; own process stopped after PID/start-time check |
| 3 | 56524 | 18216 | No listener/TCP before timeout; own process stopped after PID/start-time check |
| 4 | 56439 | 4200 | No listener/TCP before timeout; own process stopped after PID/start-time check |
| 5 | 59097 | 24004 | No listener/TCP before timeout; own process stopped after PID/start-time check |

**Verified URL/PID:** none. The candidates above were not verified endpoints. No HTTP response, page title, or served manifest check was obtained. Edge was not opened because the server did not pass verification.

The launcher printed stdout/stderr paths under `%LOCALAPPDATA%\Temp\AtelierAurelia-Phase18F\`. In this Codex execution, Windows redirected Local AppData into a per-execution Codex sandbox path; those files could not be retrieved from a fresh command session. The launcher reported no stderr lines to its console. Recorded file names were `launcher-20261213-050228.log`, `next-54825-20261213-050228-146.stdout.log` / `.stderr.log`, `next-56481-20261213-050258-523.stdout.log` / `.stderr.log`, `next-56524-20261213-050328-919.stdout.log` / `.stderr.log`, `next-56439-20261213-050359-504.stdout.log` / `.stderr.log`, and `next-59097-20261213-050429-966.stdout.log` / `.stderr.log`. Their parent path was the sandbox-specific Local AppData Temp returned by the launcher, not a path usable from a fresh command session. Run the exact command below on the owner's Windows desktop to write logs under that desktop's Local AppData Temp and keep the server available to its Edge session.

## Validation

| Check | Result |
| --- | --- |
| Windows PowerShell 5.1 parser | Passed, zero errors |
| PowerShell 7.7 parser | Passed, zero errors |
| Build ID preflight | Passed, exact match `rrdfI2ZGBB8ALMUVSmv24` |
| Dynamic-port sampling | Exercised across five distinct OS-assigned IPv4 ports |
| netstat listener/PID ownership | No listener appeared; ownership not established |
| HTTP/title/build-specific manifest | Not reached; no local listener |
| User-local temporary log creation | Directory/log creation succeeded, but Codex redirected the path into its isolated execution temp |
| Edge executable launch | Not attempted; server did not pass verification |
| Edge visual acceptance | Not performed |
| Project lint/typecheck/tests/build | Not rerun; launcher/docs only changed and existing production build was intentionally preserved |
| `git diff --check` | Passed, exit 0; Git emitted existing LF/CRLF working-copy notices |

## Owner desktop command

Run this exact command in Windows PowerShell 5.1 on the same desktop as Microsoft Edge:

```powershell
& "$env:WINDIR\System32\WindowsPowerShell\v1.0\powershell.exe" -NoLogo -NoProfile -ExecutionPolicy Bypass -File "C:\jwellery\atelier-aurelia\scripts\phase18f\Start-AtelierAurelia-EdgeReview.ps1"
```

The script checks the build and launches Edge automatically only after server identity is proven. If it cannot verify ownership or the build, it fails closed, retains its logs, and does not open an unverified URL. Do not close the Edge window or production server before completing the separate checklist in `phase18f3-browser-evidence-checklist.md`.

## Distinct milestones

- **Server launch verified:** No — Codex's process environment did not expose a persistent listener.
- **Edge opened to verified URL:** No — server verification did not pass.
- **Visual browser acceptance completed:** No — still requires owner-desktop Edge screenshots and interaction/video review.

Phase 18F.3 is **BLOCKED** on owner-desktop launch and manual evidence. This report does not claim visual acceptance, accessibility closure, media clearance, or commercial release readiness.

## Files changed in Phase 18F.3

- Replaced `scripts/phase18f/Start-AtelierAurelia-EdgeReview.ps1` with the dynamic-port, exact-build launcher described above.
- Added `phase18f3-acceptance-report.md`, `phase18f3-browser-evidence-checklist.md`, and `phase18f3-preflight-status.txt` in this folder.
