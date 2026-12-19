# Phase 25 — Remaining Owner Actions for True Disaster Recovery

To upgrade Atelier Aurelia from **Phase 25 Technical Implementation Complete (Local Staging Verified)** to **Independent / Offsite Disaster Recovery Verified**, the owner must complete the following actions:

1. **Attach a `CLASS A` External Physical Backup Drive:**
   - Connect a dedicated USB/Thunderbolt SSD or HDD with at least `>= 1 GB` free (`402.7 MB` current requirement + growth margin, formatted `NTFS` or `exFAT`).
   - Optionally enable OS BitLocker encryption on the external drive and store the BitLocker recovery key securely off-machine.
   - Run from `C:\jwellery\atelier-aurelia`:
     ```powershell
     powershell -NoProfile -ExecutionPolicy Bypass -File scripts\phase25\create-backup.ps1
     powershell -NoProfile -ExecutionPolicy Bypass -File scripts\phase25\restore-drill.ps1 -BackupDirectory <DRIVE>:\AtelierAurelia-Backups\<TIMESTAMP> -RunAppChecks
     ```
2. **Establish a `CLASS B` Offsite / Off-Machine Copy:**
   - Upload the verified archive and SHA-256 manifest to an owner-controlled, encrypted offsite storage bucket or physically store a second encrypted `CLASS A` drive at an alternate location.
   - Verify remote upload integrity by comparing remote object SHA-256 / ETag and running a periodic test download restore.
3. **Separate Secret & Private Intake Escrow:**
   - Back up any future `.env*` production credentials, domain DNS keys, and signed owner catalogue dossiers (`.cache/phase24-owner-intake/`) inside an encrypted password manager or hardware-encrypted vault rather than unencrypted archives.
4. **Confirm Disk 0 Encryption Status (`C:\`):**
   - Run `Get-BitLockerVolume` from an elevated Administrator PowerShell prompt to verify whether the workstation's internal NVMe drive (`NVMe EVMNV/512GB`) has BitLocker enabled and its recovery key safely escrowed.
