# Phase 18F runtime recovery report

**Status: OWNER-DESKTOP ACTION REQUIRED.** The recovery script is prepared and parsed successfully, but it has not been executed from this command environment because Phase 18E demonstrated that its server processes are not reachable by the actual Edge desktop. No server is running on the user's behalf.

## Preflight

- Project: `C:\jwellery\atelier-aurelia`.
- Branch: `feat/phase-4c-private-selection`.
- HEAD: `0e8636159dd24e4b73ff32e73db4557116d5c78f`.
- `.next/BUILD_ID`: `C0-4rImzOIcIMiAKEZOCR`, matching the expected build.
- Phase 18E recorded 296 status entries before this phase's new script/report files. Existing changes were retained; nothing was staged, discarded, reset, cleaned, restored or stashed.
- Node recorded in Phase 18E: `C:\Program Files\nodejs\node.exe`, v26.13.1. Next.js v16.4.6.
- Project Playwright packages/binaries are absent; no dependency was added.

## Script

Created [`Start-AtelierAurelia-EdgeReview.ps1`](../../scripts/phase18f/Start-AtelierAurelia-EdgeReview.ps1). It checks the exact project/build, Node and Next, inspects ports 3006/3008/3010 and process ownership when available, prefers free port 3008 then 3010 then 3006, leaves unknown listeners untouched, starts the existing production build bound to `127.0.0.1`, logs to Windows Temp, and verifies process/TCP/HTTP/title/build marker.

Validation performed without starting the server:

- Windows PowerShell 5.1 parser: 0 parse errors.
- Current PowerShell 7.7 parser: 0 parse errors.
- Runtime behavior and process persistence: NOT RUN; it must be invoked from the owner's interactive desktop session.

## Owner run

In an interactive Windows PowerShell 5.1 window on the same desktop where Edge is open:

```powershell
& "$env:WINDIR\System32\WindowsPowerShell\v1.0\powershell.exe" -NoLogo -NoProfile -ExecutionPolicy Bypass -File "C:\jwellery\atelier-aurelia\scripts\phase18f\Start-AtelierAurelia-EdgeReview.ps1"
```

The expected build mismatch causes the script to stop; it does not rebuild. The script prints the chosen URL and PID and leaves the independently started server running. If it cannot identify a listener owner, it will not reuse or terminate that process. Share the script's summary and exact URL after it reports ready; do not send private log contents containing unrelated paths or usernames.

