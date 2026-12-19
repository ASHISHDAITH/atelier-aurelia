# Phase 18F.5 — PowerShell HOME collision fix

**Result: FIX APPLIED; OWNER-DESKTOP ACCEPTANCE BLOCKED FROM THIS CODEX EXECUTION.**

Date: 2026-12-13  
Project: `C:\jwellery\atelier-aurelia`  
Branch / HEAD: `feat/phase-4c-private-selection` / `0e8636159dd24e4b73ff32e73db4557116d5c78f`

## Change

In `scripts/phase18f/Start-AtelierAurelia-EdgeReview.ps1`, the readiness response variable `$home` was renamed to `$homeResponse`, and its HTML content variable is `$homepageHtml`. All status, title, build-ID, and previous-build checks use those names consistently. The script has no `$home`/`$HOME` variable assignment, declaration, or `Set-Variable` use. No startup, port selection, ownership, log, manifest, or cleanup behavior was otherwise changed for this fix.

## Validation

- PowerShell 5.1 parser: zero errors.
- PowerShell 7 parser: zero errors.
- Case-insensitive `$home` / `Set-Variable` scan: clear.
- `git diff --check`: passed, with existing LF/CRLF working-copy notices.
- Local build ID: `rrdfI2ZGBB8ALMUVSmv24`.
- Node: v26.13.1; Next.js: v16.4.6.

## Runtime attempt

The updated launcher was run from `C:\jwellery\atelier-aurelia`. It selected port `56339`, started Node PID `34204` with the project root as working directory, and captured Next.js output `Ready in 1642ms`; stderr was empty. The former HOME collision did not occur.

However, this Codex execution could not observe a listener row for port 56339, so it could not proceed to TCP, HTTP 200, exact title, served build ID, or manifest-response verification. The launcher stopped only PID 34204 after confirming its PID, Node process name, and captured process start time. It did not open Edge. No owner-desktop URL/PID is verified by this run.

The run reported logs under:

`C:\Users\Admin\AppData\Local\Packages\openai.codex_2p2nqsd0c76g0\AC\#!sandbox.{f39ed2ac-d6fa-49e1-8b08-1231daba779a}\AtelierAurelia\Phase18F\20261213-053010-715`

That path is the isolated Codex Local AppData mapping, not the owner's ordinary desktop `%LOCALAPPDATA%`. A new run in the owner's normal PowerShell session will write to `%LOCALAPPDATA%\AtelierAurelia\Phase18F\<timestamp>` and is still required to establish listener ownership, HTTP identity, and Edge launch.

## Owner desktop command

Run in Windows PowerShell 5.1 on the same desktop as Edge:

```powershell
& "$env:WINDIR\System32\WindowsPowerShell\v1.0\powershell.exe" -NoLogo -NoProfile -ExecutionPolicy Bypass -File "C:\jwellery\atelier-aurelia\scripts\phase18f\Start-AtelierAurelia-EdgeReview.ps1"
```

Success requires the launcher to print the verified URL, port, Node PID, exact build ID, and normal Local AppData log folder, then `EDGE_LAUNCHED=1`. Keep the server open for manual review. An Edge launch does not itself constitute visual acceptance.

## Preserved scope and status

No homepage or Maison code, media, catalogue, licence data, dependencies, or production build was changed. Existing working-tree changes were preserved. Nothing was staged, committed, pushed, merged, or deployed.

The HOME-variable defect is fixed. Phase 18F runtime acceptance remains **BLOCKED pending owner-desktop verification**; visual review and all other release gates remain open.
