# Phase 18C — Local Runtime Verification

**Date:** 2026-12-12  
**Verdict:** BLOCKED — this session could not inspect the actual Windows host listener or prove browser reachability.

## Project preflight

- Branch: `feat/phase-4c-private-selection` (expected branch).
- Full HEAD: `0e8636159dd24e4b73ff32e73db4557116d5c78f` (expected HEAD).
- Build ID from `.next/BUILD_ID`: `f6FlCpSy7iWiODhmiokHn` (expected build).
- Installed Next.js: `16.4.6`.
- Node: `v26.13.1`; npm: `11.20.0`.
- The working tree was already dirty and had extensive modified/untracked Phase 6–18 work. Snapshot: `preflight-git-status.txt`. No reset, clean, stash, overwrite, stage, or commit was performed.
- No production rebuild was needed or run.

## Host access and runtime checks

- This command environment previously saw `EADDRINUSE` on port 3006, but it could not reliably enumerate a listener. `Get-NetTCPConnection`/`Get-CimInstance Win32_Process` were denied CIM access. That does not establish the actual Windows host process identity.
- The connected Windows Computer Use helper timed out on `list_apps` twice. After its required kernel reset, initialization timed out again. No targetable Edge window or desktop process data was obtained.
- No server was started in this phase. No Windows Firewall setting or unknown process was changed. The earlier Phase 18B test server session was already stopped.
- Consequently no actual-host PID, command line, executable, TCP connection, HTTP response, app title, or startup log is available for this phase. Build ID and Next.js version are local filesystem/package checks only.

## Actual Windows PowerShell recovery procedure

Run these read-only checks in PowerShell on the Windows desktop, not in an isolated tool shell:

```powershell
$listeners = Get-NetTCPConnection -LocalPort 3006 -State Listen -ErrorAction SilentlyContinue
$listeners | Select-Object LocalAddress, LocalPort, OwningProcess
foreach ($listener in $listeners) {
  Get-CimInstance Win32_Process -Filter "ProcessId = $($listener.OwningProcess)" |
    Select-Object ProcessId, ExecutablePath, CommandLine
}
Test-NetConnection 127.0.0.1 -Port 3006
try { Invoke-WebRequest http://127.0.0.1:3006/ -UseBasicParsing } catch { $_.Exception.Message }
```

Only if the listener is confirmed unrelated, leave it running and check port 3008. If 3008 is free, use a PowerShell window opened in `C:\jwellery\atelier-aurelia` and run:

```powershell
Get-Content .next\BUILD_ID
node -p "require('./node_modules/next/package.json').version"
npm.cmd run start -- --hostname 127.0.0.1 --port 3008
```

Leave that foreground server window open. In a second PowerShell window, verify the listening PID/command line, TCP, and page response:

```powershell
$listener = Get-NetTCPConnection -LocalPort 3008 -State Listen
$listener | Select-Object LocalAddress, LocalPort, OwningProcess
Get-CimInstance Win32_Process -Filter "ProcessId = $($listener.OwningProcess)" |
  Select-Object ProcessId, ExecutablePath, CommandLine
Test-NetConnection 127.0.0.1 -Port 3008
$page = Invoke-WebRequest http://127.0.0.1:3008/ -UseBasicParsing
$page.StatusCode
$page.ParsedHtml.title
```

Do not use Edge acceptance until that request succeeds and the actual Windows process is confirmed as `next start` for this project. If any command is blocked, send its exact output; do not stop an unidentified process.
