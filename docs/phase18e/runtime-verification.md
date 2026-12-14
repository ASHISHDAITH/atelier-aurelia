# Phase 18E runtime verification

**Verdict: BLOCKED for browser acceptance.** Runtime identity and same-command HTTP checks were obtained, but the Edge app could not reach the production server started by the available command host.

## Identity and build

- Windows PowerShell host reported computer name `toby`, Windows 10.0.26300, PowerShell 7.7.0.
- Project: `C:\jwellery\atelier-aurelia`.
- Node executable: `C:\Program Files\nodejs\node.exe`; Node `v26.13.1`.
- Next.js `16.4.6`; `.next/BUILD_ID` `C0-4rImzOIcIMiAKEZOCR`, matching the expected Phase 18D build.
- Branch `feat/phase-4c-private-selection`; HEAD `0e8636159dd24e4b73ff32e73db4557116d5c78f`.

## Port and process findings

| Port | Read-only result on 127.0.0.1 | Action |
| ---: | --- | --- |
| 3006 | TCP did not connect; loopback bind succeeded | Left unused |
| 3008 | TCP did not connect, but loopback bind failed with Windows socket-address-in-use | Left untouched; owner could not be identified |
| 3010 | TCP did not connect; loopback bind succeeded | Used for temporary production checks |

`Get-NetTCPConnection` and `Get-CimInstance Win32_Process` could not enumerate listener ownership; CIM returned “Access to a CIM resource was not available to the client.” No unknown process was terminated.

The production command was `C:\Program Files\nodejs\node.exe C:\jwellery\atelier-aurelia\node_modules\next\dist\bin\next start --hostname 127.0.0.1 --port 3010`. Temporary launched PIDs included 18324, 28612, and 35764. Their process arguments are known from the launch command, but a separate OS command-line query was unavailable. Startup output is preserved in `evidence/security-server-startup.log` and `evidence/route-server-startup.log`; the matching error logs are empty or absent. These temporary processes were stopped after their checks.

In a single PowerShell command context, one production start returned TCP connected and HTTP 200, title `Atelier Aurelia — The House of Light`, and 74,584 HTML characters. A separate persistent start reported Next.js Ready, but the next shell could not connect; actual Edge showed `ERR_CONNECTION_REFUSED` and later `ERR_CONNECTION_TIMED_OUT`. This demonstrates an execution-host/browser networking boundary. No server remains running for owner acceptance.

## Verified and blocked

- **PASS:** Expected build identity and Next.js version.
- **PASS:** Security smoke command returned exit 0 (details in `security-smoke-report.md`).
- **PASS:** Source-generated HTTP checks for 51 discovery routes and core pages (details in `route-acceptance-report.md`).
- **BLOCKED:** Edge route rendering, responsive visuals, Console/Network, browser interactions, and actual video frames.
- **NOT RUN:** Separate security approval, full production hardening, or release approval.

