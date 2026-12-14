# Phase 18F final report

**Verdict: BLOCKED — interactive Windows desktop execution is required for persistent local server and Edge acceptance.**

## Completed in this phase

- Preflight confirmed the expected branch, full HEAD, and `.next/BUILD_ID`.
- Created a Windows PowerShell 5.1 recovery script that checks project/build/Node/Next, inspects ports and process ownership, reuses only a verified project server, leaves unknown processes untouched, selects a free requested port, captures startup logs in Windows Temp, and verifies server identity over loopback.
- Parsed the script with both Windows PowerShell 5.1 and PowerShell 7.7; each reported zero parse errors.
- Created all requested Phase 18F acceptance reports and browser-evidence index.

## Not run

- The script was intentionally not executed from the available Codex command host. Phase 18E showed that processes launched there were not persistently reachable by the actual Edge app. It must run in an interactive Windows PowerShell 5.1 session on the desktop running Edge.
- No server remains running; no Edge visual, responsive, interaction, Console/Network, video-frame, or accessibility smoke evidence was captured.
- Do not repeat Phase 18E's discovery-route HTTP checks, 39 tests, media hashes, or security smoke absent a code/config change; those results remain documented in `docs/phase18e/`.

## Owner continuation

Open Windows PowerShell 5.1 on the desktop with Edge and run:

```powershell
& "$env:WINDIR\System32\WindowsPowerShell\v1.0\powershell.exe" -NoLogo -NoProfile -ExecutionPolicy Bypass -File "C:\jwellery\atelier-aurelia\scripts\phase18f\Start-AtelierAurelia-EdgeReview.ps1"
```

Then open the exact URL it prints in a normal Edge window, press Ctrl+Shift+R, verify route navigation and return to the homepage, and keep the server running during the reviews. Capture the 18 evidence items and complete the checklists in this folder. If Edge cannot reach it, report the exact Edge error plus TCP/HTTP results from that same PowerShell window; do not change firewall/proxy settings.

## Invariants

- Branch remains `feat/phase-4c-private-selection`; HEAD remains `0e8636159dd24e4b73ff32e73db4557116d5c78f`.
- No app source, dependency, original media, catalogue or rights data changed. `verifiedProducts` remains empty; 30 rights remain UNKNOWN; seven Adobe assets remain HOLD.
- No stage, commit, push, merge, deployment, cleanup, or unknown-process termination.
- Phase 18F remains BLOCKED; Phase 3A remains open and commercial release is not cleared.

