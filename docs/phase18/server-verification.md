# Phase 18 — Production Server Verification

## Phase 18A rebuild addendum — 2026-12-12

The refined production build is Next.js 16.4.6 build `f6FlCpSy7iWiODhmiokHn`. A read-only `Get-Process` check for the previously reported PIDs 25756 and 3188 and a targeted `netstat` check for port 3006 returned no process/listener in the command environment. No server was started, stopped or restarted. This environment observation does not establish the state of another isolated browser session; manual Edge confirmation is still required.

The server history below records the earlier Phase 18 setup and must not be read as proof that it currently serves the Phase 18A build.

**Date:** 2026-12-12

- Branch: `feat/phase-4c-private-selection`.
- Full HEAD: `0e8636159dd24e4b73ff32e73db4557116d5c78f`.
- Production build ID: `1PE5NXO1j6dh0KgmznSt9`; `.next/BUILD_ID` last written `2026-12-11 23:05:34 +05:30`.
- Relevant collection/discovery source files were last modified before the build: collection page `22:58:25`, discovery page `23:03:38`, discovery data `22:58:24`.

## Listener and build

- At the initial inspection, no listener was exposed on ports 3005, 3006, 3100, 3010 or 3011.
- A later elevated read-only inspection found project Next.js PID 35624 on `127.0.0.1:3005`, command `next start --hostname 127.0.0.1 --port 3005`. A GET to this listener timed out. Its exact origin in this workflow could not be established, so it was left untouched.
- Port 3006 was then checked and reported free. The current server was started in a foreground execution session, loopback-only: `next start --hostname 127.0.0.1 --port 3006`.
- Next.js 16.4.6 reported `Ready` at `http://127.0.0.1:3006`. Read-only listener inspection confirmed PID 3188, `node.exe`, with command line `next start --hostname 127.0.0.1 --port 3006`.
- The current foreground process serves the checkout's `.next` directory and build ID `1PE5NXO1j6dh0KgmznSt9`. A one-shot same-process GET to this build earlier returned HTTP 200 with title `Atelier Aurelia — The House of Light`; the one-shot process ended. A separate GET to the current foreground session timed out from the command sandbox. The isolated in-app browser also previously timed out. Thus a response from the current foreground session and a successful Edge page load remain **unconfirmed**.

**Manual confirmation required:** In a new Edge tab, open **http://127.0.0.1:3006** and confirm whether the Atelier Aurelia page loads. Do not treat Next's `Ready` output or the earlier one-shot GET as proof that the current Edge session loaded it. If Edge fails, provide the exact error.

The current server is bound to loopback only and remains running for the user's manual check. No process was terminated.
