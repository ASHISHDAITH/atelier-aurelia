# Phase 18F.4 — Startup recovery and Edge handoff

**Result: BLOCKED in Codex; owner-desktop verification remains required.**

Run date: 2026-12-13 05:21 (+05:30)  
Project: `C:\jwellery\atelier-aurelia`  
Branch / HEAD: `feat/phase-4c-private-selection` / `0e8636159dd24e4b73ff32e73db4557116d5c78f`  
Expected build: `rrdfI2ZGBB8ALMUVSmv24`

## Finding

The application and production build did start. In a direct foreground diagnostic from the project directory, Next.js 16.4.6 printed its local URL and `Ready` in about 1.1 seconds. The repaired launcher also started Node from the correct project root, with the exact Next.js CLI path and correctly quoted argument string. Its stdout reported `Ready in 732ms`; stderr was empty.

The failure is isolated to the Codex execution boundary: the parent launcher could not observe the child process's listener in `netstat`, and its loopback TCP/HTTP checks therefore could not reach the child. A separate command session likewise could not observe the foreground diagnostic server. This is not evidence of a Next.js startup error, a port collision, or an invalid production build. Repeating port attempts inside this same boundary cannot establish a usable Edge endpoint, so the launcher now fails closed after one non-collision stall, saves diagnostics, and stops only its own process after matching PID, Node process name, and process start time.

Because listener ownership, HTTP 200, page title, served build ID, and manifest response could not be verified end to end, the script correctly did **not** open Edge. No URL/PID is accepted for browser review.

## Build and environment checks

| Check | Observed result |
| --- | --- |
| Local `.next/BUILD_ID` | `rrdfI2ZGBB8ALMUVSmv24`, exact match |
| Previous build ID | `C0-4rImzOIcIMiAKEZOCR`; rejected by exact local build pin |
| Node executable/version | `C:\Program Files\nodejs\node.exe`, v26.13.1 |
| Next.js version/entry | v16.4.6 at `node_modules\next\dist\bin\next` |
| Prerendered homepage and build manifest | Present |
| Local manifest SHA-256 | `9476E0AFD3F9DA68A64E6EC58631191FD3EACA62C9F5A377E7517FE9A89E59EA` |
| Startup working directory | `C:\jwellery\atelier-aurelia` |
| Selected loopback port | 54807 (OS assigned) |
| Started process | PID 6284; captured process start ticks `639327162723251721` |
| Next startup output | `Ready in 732ms`; stderr empty |
| Listener / TCP / HTTP / title / served build / remote manifest | Not observable from this Codex execution; not passed |
| Cleanup | Only the launcher's PID 6284 was stopped after PID, process name, and start-time identity matched |
| Edge | Not launched |

The exact title constant is assembled with `[char]0x2014`, avoiding PowerShell 5.1 source-code-page corruption of the em dash.

## Persistent diagnostics

The launcher default is the required user-local location:

`$env:LOCALAPPDATA\AtelierAurelia\Phase18F\<timestamp>`

For this Codex-host diagnostic only, `LOCALAPPDATA` was directed to a project-local evidence folder so the logs remained readable outside the isolated process temp area:

`C:\jwellery\atelier-aurelia\docs\phase18f-homepage\startup-logs\codex-diagnostic\AtelierAurelia\Phase18F\20261213-052110-785`

Files: `launcher.log`, `verification.jsonl`, `next-54807-1.stdout.log`, and `next-54807-1.stderr.log`. The stdout contains Next's version, local URL, and ready timing; stderr is empty. Diagnostic logs are retained and never auto-deleted. An owner desktop run will use the ordinary Local AppData location unless its environment overrides that variable.

## Launcher changes

`scripts/phase18f/Start-AtelierAurelia-EdgeReview.ps1` now:

- Pins and checks the exact expected build ID before launching anything.
- Selects an OS-assigned IPv4 loopback port and explicitly sets the project working directory.
- Quotes the project's Next.js CLI path in the child command line.
- Writes timestamped stdout, stderr, launcher, and JSONL state logs.
- Detects early exit and records captured output; retries only a proven bind collision, at most once.
- Treats a live process with no observable listener as a diagnostic failure, not success.
- Verifies listener PID, TCP, HTTP 200, exact title, build marker, stale-build absence, and build-manifest hash before launching regular Edge.
- Stops only its own process after checking PID, Node process name, and process lifetime; leaves a verified server running.

## Validation

- Windows PowerShell 5.1 parser: zero errors.
- PowerShell 7 parser: zero errors.
- `git diff --check`: passed; Git reported existing LF/CRLF working-copy notices.
- Application lint/typecheck/tests/build were not rerun; no application code or build output was changed.
- Branch, HEAD, and all pre-existing dirty/untracked project files were preserved. No staging, commit, push, merge, or deployment occurred.

## Owner desktop handoff

Run this exact command in Windows PowerShell 5.1 on the same Windows desktop as Edge:

```powershell
& "$env:WINDIR\System32\WindowsPowerShell\v1.0\powershell.exe" -NoLogo -NoProfile -ExecutionPolicy Bypass -File "C:\jwellery\atelier-aurelia\scripts\phase18f\Start-AtelierAurelia-EdgeReview.ps1"
```

If verification succeeds, the script prints `VERIFIED_URL`, `PORT`, `NODE_PID`, `BUILD_ID`, and `LOG_DIRECTORY`, then opens regular Microsoft Edge. If it fails, retain and send the full output and the folder shown after `LOG_DIRECTORY` (or in the error); do not manually browse an unverified URL. A successful Edge launch is still only a handoff, not visual acceptance. Record genuine screenshots and complete the existing browser checklist separately.

## Status boundaries

- Launcher repair: implemented and parser-validated.
- Next.js foreground startup: observed ready.
- Verified persistent listener and HTTP identity: **not passed in Codex**.
- Normal Edge opened: **no**.
- Visual/browser acceptance: **pending**.
- Phase 3A, rights clearance, independent media backup, and commercial release: remain open/pending as previously recorded.

**Verdict: BLOCKED pending owner-desktop runtime verification and Edge review.**
