# Phase 25 — Backup Operations Runbook & Retention Policy

---

## 1. Standard Operating Commands

Run all commands from `C:\jwellery\atelier-aurelia` in Windows PowerShell:

1. **Discover and classify connected drives:**
   ```powershell
   powershell -NoProfile -ExecutionPolicy Bypass -File scripts\phase25\discover-backup-targets.ps1
   ```
2. **Dry-run estimation against an attached external (`CLASS A`) drive (e.g., `E:\`):**
   ```powershell
   powershell -NoProfile -ExecutionPolicy Bypass -File scripts\phase25\create-backup.ps1 -DestinationRoot E:\ -DryRun
   ```
3. **Create + verify timestamped `CLASS A` backup automatically:**
   ```powershell
   powershell -NoProfile -ExecutionPolicy Bypass -File scripts\phase25\create-backup.ps1
   ```
   *(Automatically selects a qualifying `CLASS A` drive with `>= 15%` free headroom, writes `E:\AtelierAurelia-Backups\<YYYY-MM-DD_HHmmss>\`, and executes `verify-backup.ps1`. Fails closed with exit code `2` if no independent destination exists.)*
4. **Re-verify an existing backup directory:**
   ```powershell
   powershell -NoProfile -ExecutionPolicy Bypass -File scripts\phase25\verify-backup.ps1 -BackupDirectory E:\AtelierAurelia-Backups\2026-12-14_143000
   ```
5. **Run a full checksum + application restore drill:**
   ```powershell
   powershell -NoProfile -ExecutionPolicy Bypass -File scripts\phase25\restore-drill.ps1 -BackupDirectory E:\AtelierAurelia-Backups\2026-12-14_143000 -RunAppChecks
   ```

---

## 2. Retention & Schedule Policy (Manual — No Automatic Deletion)

- **Milestone Full Backup:** At the start/close of every major phase or release gate.
- **Weekly Active-Development Backup:** Once per week while code or catalogue media changes continue.
- **Pre-Change Snapshot:** Before major dependency upgrades, Node/Next.js upgrades, or bulk photography additions.
- **Verification Cadence:** Immediate read-after-write SHA-256 verification on creation (`verify-backup.ps1`) plus **quarterly** isolated `restore-drill.ps1 -RunAppChecks` drills.
- **Copy Target (3-2-1 Goal):** Keep GitHub (`origin`) for committed source history, plus at least **two independent copies** (`CLASS A` encrypted external drive + `CLASS B` offsite remote storage) for `C:\jwellery\photo`, `.cache` private owner evidence (encrypted separately), and recovery baselines.
- **No Auto-Pruning:** Old timestamped backup folders are preserved; manual retirement requires owner review after verifying two newer passing copies.
