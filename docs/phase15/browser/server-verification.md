# Phase 15 — Production Server Verification

**Status: BLOCKED — HTTP response not verified from this session.**

## Observed build and process

- Project root: `C:\jwellery\atelier-aurelia`.
- Branch / HEAD: `feat/phase-4c-private-selection` / `0e8636159dd24e4b73ff32e73db4557116d5c78f`.
- The successful Phase 14 production build is present. `.next/BUILD_ID`: `wEY3tcL5CBjIyjtgjGHLR`.
- Port 3100 was confirmed free immediately before starting the server.
- The Codex process session launched `npm.cmd run start -- --hostname 127.0.0.1 --port 3100` from the project root. Next.js 16.4.6 printed `Ready in 1027ms` and the URL `http://127.0.0.1:3100`.
- The same Codex execution session remains open. Windows process-table/listener enumeration was unavailable in this sandbox, so no OS PID is asserted.
- A direct HTTP request from the execution environment timed out at `127.0.0.1:3100`, including after network permission was granted. The responding HTTP process/build identity therefore has not been independently confirmed by a response body or header.

## Required user confirmation

Before treating the URL as verified, open a new Microsoft Edge tab manually and enter `http://127.0.0.1:3100`. Confirm that the address bar shows exactly this URL and that Atelier Aurelia loads. If it does not load, report the browser error text; do not restore an unrelated tab or use an old development server. If the terminal session has ended, tell us before starting another server so port/process state can be checked again.

No Edge automation was used. Browser route checks and screenshots must wait for confirmation that this URL serves the current production build.
