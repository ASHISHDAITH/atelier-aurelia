# Phase 18F.2 — Edge review server checklist

**Status: BLOCKED — owner-host launch and verification required**  
**Required build:** `rrdfI2ZGBB8ALMUVSmv24`  
**Expected page title:** `Atelier Aurelia — The House of Light`

## Launcher changes

- The launcher pins the required build ID; callers can no longer override it with the previous ID.
- The local `.next/BUILD_ID` is checked for exact equality before any listener inspection or process start.
- An existing project server is reused only when the exact page title, exact build ID in homepage HTML, and build-specific manifest response all match.
- Unknown or unverified listeners are left untouched. The launcher does not change firewall, proxy, or security settings.
- Post-start success requires TCP, HTTP 200, the exact page/build proof, readable launched-process command evidence, and a listener owned by that PID. Failure prints diagnostics and logs and leaves any process untouched.
- Startup logs use `%TEMP%\AtelierAurelia-Phase18F\` with timestamped stdout and stderr filenames.

## Codex execution result

| Check | Result |
| --- | --- |
| `.next/BUILD_ID` | Exact match: `rrdfI2ZGBB8ALMUVSmv24` |
| PowerShell 5.1 parser | Passed: zero parse errors |
| Port 3006 | No enumerated listener; loopback bind succeeded |
| Ports 3008 and 3010 | No enumerated listener; loopback binds failed with an unidentified conflict/reservation; neither was used |
| Selected URL and PID | `http://127.0.0.1:3006`, PID `7648` (temporary attempt only; not verified as persistent or owner-host reachable) |
| Startup response | TCP connected and HTTP returned 200 during launcher execution. The launcher proceeded past exact page-title and build identity checks. |
| Listener ownership / process command | Not verified. Windows process/CIM access did not provide the command line or listener ownership proof. |
| Persistence | Not verified. A later independent request from the command environment did not establish the server. Do not use the URL above as an Edge review endpoint. |
| Logs | Launcher reported `next-3006-20261213-044729.stdout.log` and `next-3006-20261213-044729.stderr.log` under its `%TEMP%\AtelierAurelia-Phase18F\` directory. That directory resolved inside the isolated Codex execution temp and was not available from a fresh command session. |

Warnings mean the Codex command session cannot establish the required same-host process identity and persistent listener. The run does not count as a successful review-server launch or as Edge acceptance.

## Owner-host start and evidence checklist

Run this in Windows PowerShell 5.1 on the same desktop as Edge:

```powershell
& "$env:WINDIR\System32\WindowsPowerShell\v1.0\powershell.exe" -NoLogo -NoProfile -ExecutionPolicy Bypass -File "C:\jwellery\atelier-aurelia\scripts\phase18f\Start-AtelierAurelia-EdgeReview.ps1"
```

Record the output and retain both log files. A valid result must show all of the following before opening Edge:

- [ ] Expected and actual build IDs both equal `rrdfI2ZGBB8ALMUVSmv24`.
- [ ] A confirmed-free `127.0.0.1` port was selected. Any occupied or indeterminate listener remains untouched.
- [ ] Launched PID, executable, and command line identify this repository's `next start` process.
- [ ] A listener on the selected port is owned by that PID.
- [ ] TCP succeeds and homepage responds HTTP 200.
- [ ] Page title equals `Atelier Aurelia — The House of Light`.
- [ ] Homepage HTML includes the exact build ID and the build-specific manifest responds HTTP 200.
- [ ] Stdout and stderr log paths are recorded and files retained.
- [ ] Only after all checks pass, open the printed URL in Edge and conduct the separate manual visual review.

**Edge acceptance remains pending.** Do not claim responsive, keyboard, Console/Network, or hero-video acceptance from the launcher output.
