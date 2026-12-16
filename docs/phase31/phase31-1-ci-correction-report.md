# Phase 31.1 — Cross-Platform Backup Path Validation & GitHub CI Repair

**Project:** Atelier Aurelia — *The House of Light* (`THE OBSIDIAN MAISON`)
**Branch:** `feat/phase-4c-private-selection`
**Triggered After Commit:** `ac30f2ab232d6d722b94f8baa9c2bf7b91ad09ad` (`73 / 75` passed, `2` failed on Ubuntu runner)
**Failed CI Run:** `https://github.com/ASHISHDAITH/atelier-aurelia/actions/runs/49815186045`

---

## 1. Exact Original Failure & Root Cause

- **Failing Tests in `lib/backup-manifest.test.mjs` (Ubuntu runner):**
  1. `validates complete Phase 25 backup manifest cleanly`
  2. `blocks unsafe destination paths and backup/restore traversal paths`
- **Root Cause:** [`scripts/phase25/validate-backup-manifest.mjs`](file:///C:/jwellery/atelier-aurelia/scripts/phase25/validate-backup-manifest.mjs) previously imported host-dependent `isAbsolute`, `normalize`, and `resolve` directly from `node:path`. On GitHub Actions Ubuntu (`posix`), Windows paths such as `E:\AtelierAurelia-Backups\2026-12-14_143000` returned `isAbsolute === false` and were resolved relative to the Linux working directory, rejecting valid external Windows backup paths.

## 2. Cross-Platform Path-Validation Changes

Updated [`scripts/phase25/validate-backup-manifest.mjs`](file:///C:/jwellery/atelier-aurelia/scripts/phase25/validate-backup-manifest.mjs):

- **String-Driven Path Flavour (`classifyAbsolutePath`):** Evaluates path strings deterministically instead of trusting the host OS:
  - **Windows drive paths (`^[A-Za-z]:[\\/]`):** Converts mixed `/` to `\`, normalizes via `path.win32.normalize`, verifies `path.win32.isAbsolute`, preserves drive roots (`C:\`), strips trailing slashes on deeper paths, and lowercases for Windows case-insensitive comparison.
  - **POSIX absolute paths (`/...`):** Rejects mixed backslashes (`\`), normalizes via `path.posix.normalize`, preserves `/`, and strips trailing slashes cleanly.
  - **Rejections:** Null/control bytes, relative paths, drive-relative paths (`C:relative.txt`), UNC network shares (`\\server\...`, `//server/...`), and raw `..` traversal segments checked **before** normalization.
- **Separator-Aware Collision Detection (`withTrailingSeparator`):** Replaces naive prefix concatenation with separator-boundary matching across both ancestor and descendant directions so sibling directories (e.g., `C:\jwellery\atelier-aurelia-backups`, `/srv/atelier-aurelia-backups`) stay valid while protected roots (`C:\jwellery\atelier-aurelia`, `C:\jwellery\photo`, `/srv/atelier-aurelia`, `/`) and descendants remain blocked.
- **`verifyRestoredFiles` Containment Guard:** Uses separator-aware `baseWithSep` containment (`full !== resolvedBase && !full.startsWith(baseWithSep)`).

## 3. Expanded Test Coverage ([`lib/backup-manifest.test.mjs`](file:///C:/jwellery/atelier-aurelia/lib/backup-manifest.test.mjs))

Retained all existing 7 test blocks (`AA-` exclusions, checksum/size/missing detection, headroom, traversal, duplicate paths) and added `enforces cross-platform Windows and POSIX destination and sibling collision semantics`, testing:
- Windows external drive (`e:\AtelierAurelia-Backups\2026-12-16\`, `E:/AtelierAurelia-Backups/./snap`), case variations, trailing slashes, dot segments, traversal (`E:\AtelierAurelia-Backups\..\secret`), protected root, descendant, sibling (`C:\jwellery\atelier-aurelia-backups`), drive-relative (`C:relative.txt`), and UNC shares (`\\server\...`, `//server/...`).
- POSIX external path (`/mnt/backup/atelier-aurelia`), trailing/dot normalization, POSIX protected root/descendant/sibling, `/` collision, traversal (`/mnt/backup/../project`), relative path (`relative/path`), and unsafe mixed separator (`/mnt/backup\secret`).

## 4. Verification Status & Remaining Notes

- **Windows Local Verification (`node`):** `npm.cmd run lint` (`0`), `npm.cmd run typecheck` (`0`), `npm.cmd test` (**`76 / 76`** passed), `npm.cmd run build` (`85` routes), `git diff --check` (`0`), and Phase 25 staging manifest check (`871 / 871` verified).
- **WSL2 Ubuntu Check (`wsl -d Ubuntu`):** Kernel verified (`Linux toby 6.18.58.1-microsoft-standard-WSL2`), but `node` binary is absent inside the WSL2 distro (`wsl` execution not counted as Linux Node run). True Linux validation is verified via the live GitHub Actions Ubuntu CI workflow after push.
- **Commercial Launch Decision:** Unchanged — **`NO-GO — COMMERCIAL LAUNCH BLOCKED`** (80 media coverage findings, 0 verified SKU products, missing external `CLASS A`/`B` encrypted backup, and missing business identity/legal approvals remain).
