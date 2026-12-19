# Phase 25 — Disaster Recovery Runbook

---

## 1. Recovery Scope Boundaries

| Failure Scenario | Primary Source | Secondary Source | Notes |
| --- | --- | --- | --- |
| **Application code loss (committed work)** | GitHub `origin` (`https://github.com/ASHISHDAITH/atelier-aurelia`) | Latest `CLASS A` backup (`git-bundle/atelier-aurelia.bundle` + `repo/`) | GitHub protects committed refs only; local `.env*`, `.cache/`, and `C:\jwellery\photo` are **not** stored on GitHub. |
| **Complete workstation / Disk 0 NVMe failure** | Verified `CLASS A` external drive or `CLASS B` offsite vault | GitHub `origin` (`repo` history only) | **Currently exposed until owner creates first `CLASS A` / `CLASS B` backup.** |
| **Master photography corruption / deletion (`C:\jwellery\photo`)** | Verified `CLASS A` / `CLASS B` `payload/photo/` | None on GitHub | Cross-verify all 98 restored files against `C:\jwellery\recovery\baselines\photo-sha256-pre-phase0.csv` and `Compare-MediaBackup.ps1`. |

---

## 2. Clean Workstation Recovery Procedure

1. **Extract Archive to Clean Staging Location (UTF-8 Preserved):**
   ```powershell
   Add-Type -AssemblyName System.IO.Compression.FileSystem
   [System.IO.Compression.ZipFile]::ExtractToDirectory(
     "E:\AtelierAurelia-Backups\<TIMESTAMP>\atelier-aurelia-backup.zip",
     "C:\jwellery-restored",
     [System.Text.Encoding]::UTF8
   )
   ```
2. **Validate Every File Checksum Before Using Files:**
   ```powershell
   node C:\jwellery-restored\payload\repo\scripts\phase25\validate-backup-manifest.mjs `
     E:\AtelierAurelia-Backups\<TIMESTAMP>\backup-manifest.json `
     C:\jwellery-restored\payload
   ```
3. **Restore Repository & Full Git History:**
   ```powershell
   git clone C:\jwellery-restored\payload\git-bundle\atelier-aurelia.bundle C:\jwellery\atelier-aurelia
   cd C:\jwellery\atelier-aurelia
   git checkout feat/phase-4c-private-selection
   git remote set-url origin https://github.com/ASHISHDAITH/atelier-aurelia.git
   ```
   *(If uncommitted snapshot recovery is needed beyond `HEAD`, sync working files from `C:\jwellery-restored\payload\repo\`.)*
4. **Restore Untouched Master Photography & Recovery Folder:**
   ```powershell
   robocopy C:\jwellery-restored\payload\photo C:\jwellery\photo /E /COPY:DAT
   robocopy C:\jwellery-restored\payload\recovery C:\jwellery\recovery /E /COPY:DAT
   powershell -NoProfile -ExecutionPolicy Bypass -File C:\jwellery\recovery\scripts\Test-RecoveryIntegrity.ps1
   ```
5. **Reinstall Dependencies & Verify Application Build:**
   ```powershell
   npm.cmd ci
   npm.cmd run lint
   npm.cmd run typecheck
   npm.cmd test
   npm.cmd run build
   ```
6. **Restore Secrets & Private Intake Separately:** Re-supply `.env*` secrets and encrypted owner evidence into `.cache/phase24-owner-intake/` from the owner's dedicated password/secret vault (never stored in ordinary backup archives).
