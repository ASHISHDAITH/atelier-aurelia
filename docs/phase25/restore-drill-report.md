# Phase 25 — Isolated Restoration Drill Report

**Drill Execution Timestamp:** `2026-12-14T14:44:46Z`**Backup Run ID:** `AA-BKP-2026-12-14_144102`**Staged Source Classification:** `CLASS D — LOCAL STAGING ONLY` (`C:\Users\Admin\AppData\Local\Temp\AtelierAurelia-Phase25-Staging\AtelierAurelia-Backups\2026-12-14_144102`)**Isolated Restoration Target:** `C:\Users\Admin\AppData\Local\Temp\aa-p25-r` (cleaned up after verification)

---

## 1. Real Bugs Caught & Fixed During Restoration Testing

Running the actual restoration drill surfaced three real Windows-specific defects that static manifest creation would have missed:

1. **PowerShell 5.1 BOM-less UTF-8 Double-Encoding + `tar.exe` `CP1252` Filename Corruption:** Initial drills failed when `restore-drill.ps1` flagged `25` missing files in `C:\jwellery\photo` containing Unicode ellipsis (`…`, `U+2026`), caused by `bsdtar` (`CP1252` ACP) and PowerShell `Get-Content` defaulting to ANSI on BOM-less UTF-8 JSON. Fixed by switching archiving to `.NET System.IO.Compression.ZipFile` (`UTF-8`, `NoCompression`) and explicit UTF-8 `ReadAllText`/`WriteAllText`.
2. **PowerShell `NativeCommandError` on `npm warn`:** `npm.cmd ci --prefer-offline` writes non-fatal deprecation warnings (`npm warn deprecated eslint@9.39.5`) to `stderr`, which halted execution under `$ErrorActionPreference = "Stop"`. Fixed by restoring `Continue` around external `npm.cmd` calls while strictly checking `$LASTEXITCODE`.
3. **Windows `MAX_PATH` Cleanup in `node_modules`:** PowerShell `Remove-Item` hit 260-character path errors inside nested `typescript-eslint` `node_modules` directories. Fixed by shortening the temp restore root (`$env:TEMP\aa-p25-r`) and using Node's long-path `fs.rmSync(..., { recursive: true, force: true })`.

---

## 2. Final Passing Drill Verification Output

- **Extracted & SHA-256 Verified Files:** **`871 / 871`** (`490,960,978` bytes; `0` missing, `0` size mismatches, `0` checksum mismatches)
  - `repo/`: `705` files
  - `photo/` (untouched master originals vs `C:\jwellery\photo`): **`98 / 98`** verified (`0` mismatches, all `25` `U+2026` filenames verified)
  - `recovery/`: `67` files
  - `git-bundle/atelier-aurelia.bundle`: `1` file — `git bundle verify` (`is okay`) + isolated `git clone` verified `HEAD = a1e7fbec10864ddf32102242d9ac869f10cddf88`
- **Excluded Entries Logged (`17` rules, zero credential leaks):** `.git`, `node_modules`, `.next`, `.cache`, `.vercel`, `docs/phase18f-homepage/startup-logs`, `tsconfig.tsbuildinfo`, and `10` transient `.log` files.
- **Isolated Restored Application Verification (`payload\repo\`):**
  - `npm.cmd ci --prefer-offline` — **PASS**
  - `npm.cmd run lint` — **PASS**
  - `npm.cmd run typecheck` — **PASS**
  - `npm.cmd test` — **PASS**
  - `npm.cmd run build` — **PASS**
- **Temp Directory Cleanup:** `cleanedUpRestoreTempDir = true` (`Test-Path $env:TEMP\aa-p25-r` = `False`); live `C:\jwellery\atelier-aurelia`, `C:\jwellery\photo` (`98` files), and `C:\jwellery\recovery` (`67` files) untouched.
- **Independent Physical / Offsite Status:** Because the archive resides on `C:\` (`CLASS D`), true external disaster recovery remains **`BLOCKED — INDEPENDENT DESTINATION REQUIRED`** until run on a `CLASS A` external drive or `CLASS B` remote vault.
