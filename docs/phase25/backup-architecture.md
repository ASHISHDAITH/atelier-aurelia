# Phase 25 — Backup & Disaster Recovery Architecture

**Scripts Root:** `scripts/phase25/`**Archive Tooling:** `.NET System.IO.Compression.ZipFile` (`UTF-8` encoding, `CompressionLevel.NoCompression`, ZIP64-capable) + `git bundle` + SHA-256 (`Get-FileHash` / Node `crypto`)

---

## 1. Component Inventory

| File | Responsibility |
| --- | --- |
| [`backup-common.psm1`](file:///C:/jwellery/atelier-aurelia/scripts/phase25/backup-common.psm1) | Protected source checks, path traversal prevention, exclusion matching, symlink-safe recursive scanning (`SkipDirNames`), and `CLASS A`–`CLASS D` hardware destination classification. |
| [`discover-backup-targets.ps1`](file:///C:/jwellery/atelier-aurelia/scripts/phase25/discover-backup-targets.ps1) | Inspects drives/volumes, totals source sizes across `repo`, `photo`, and `recovery`, applies 15% capacity headroom, and emits JSON selection status. |
| [`create-backup.ps1`](file:///C:/jwellery/atelier-aurelia/scripts/phase25/create-backup.ps1) | Non-destructive backup builder. Supports `-DryRun`, explicit `-DestinationRoot`, or `-AllowLocalStaging` (`CLASS D`). Creates timestamped folder `AtelierAurelia-Backups\<YYYY-MM-DD_HHmmss>`, copies payload, generates portable `atelier-aurelia.bundle`, computes per-file SHA-256 hashes, writes `atelier-aurelia-backup.zip` (UTF-8), and calls `verify-backup.ps1`. |
| [`verify-backup.ps1`](file:///C:/jwellery/atelier-aurelia/scripts/phase25/verify-backup.ps1) | Runs Node schema/hash validator against `payload/`, inspects ZIP entry counts, compares every master photo in backup byte-for-byte against `C:\jwellery\photo`, and writes `backup-verification-report.json`. |
| [`restore-drill.ps1`](file:///C:/jwellery/atelier-aurelia/scripts/phase25/restore-drill.ps1) | Extracts `atelier-aurelia-backup.zip` (UTF-8) into isolated `$env:TEMP\AtelierAurelia-Phase25-Restore-Test`, verifies all file sizes and SHA-256 hashes, verifies and clones `atelier-aurelia.bundle`, verifies all 98 master photos, optionally runs `npm.cmd ci`, `lint`, `typecheck`, `test`, and `build` in the restored tree, and cleans up only the temp restore test dir. |
| [`validate-backup-manifest.mjs`](file:///C:/jwellery/atelier-aurelia/scripts/phase25/validate-backup-manifest.mjs) | Independent schema, path-safety, exclusion-leakage, capacity, and SHA-256 payload verifier; unit-tested in [`lib/backup-manifest.test.mjs`](file:///C:/jwellery/atelier-aurelia/lib/backup-manifest.test.mjs). |

---

## 2. Backup Format & Non-Destructive Guarantees

- **Why UTF-8 `System.IO.Compression.ZipFile` (`NoCompression`) + Explicit UTF-8 Manifest I/O:** During initial restore-drill testing, Windows PowerShell 5.1's `Get-Content` (defaulting to `CP1252` on BOM-less UTF-8 JSON) and native `tar.exe` (`CP1252` ACP) mangled Unicode ellipsis (`…`, `U+2026`) in 25 master filenames inside `C:\jwellery\photo`. Switching both archiving (`ZipFile` with `[System.Text.Encoding]::UTF8`, `NoCompression`) and PowerShell manifest reads/writes (`[System.IO.File]::ReadAllText`/`WriteAllText` with BOM-less UTF-8) preserves every Unicode filename and SHA-256 digest byte-for-byte.
- **Immutability & Append-Only Layout:** Every run generates a fresh timestamp directory (`AtelierAurelia-Backups\2026-12-14_HHmmss`). Previous backups are never overwritten or pruned automatically.
- **Archive Encryption Limitation:** `atelier-aurelia-backup.zip` is unencrypted at rest. When storing backups on external `CLASS A` media or remote `CLASS B` buckets, enable hardware/OS encryption (e.g., owner-managed BitLocker with escrowed recovery keys or SSE-KMS/client-side age/GPG encryption) before moving media offsite.
