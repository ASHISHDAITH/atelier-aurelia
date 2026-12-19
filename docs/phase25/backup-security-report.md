# Phase 25 — Backup Security & Privacy Audit

**Scope:** [`scripts/phase25/backup-common.psm1`](file:///C:/jwellery/atelier-aurelia/scripts/phase25/backup-common.psm1), [`scripts/phase25/validate-backup-manifest.mjs`](file:///C:/jwellery/atelier-aurelia/scripts/phase25/validate-backup-manifest.mjs), [`lib/backup-manifest.test.mjs`](file:///C:/jwellery/atelier-aurelia/lib/backup-manifest.test.mjs)

---

## 1. Secret & Sensitive Data Protection Controls

- **Hardcoded Secret Pattern Exclusion:** `.env`, `.env.*`, `*.key`, `*.pem`, `*.pfx`, `*.p12`, `*.crt`, `*.p8`, and `.vercel/` are blocked both during payload discovery (`Get-RepoExclusionMatch`) and during manifest schema validation (`shouldExcludeRelativePath`).
- **Private Owner Evidence Protection:** `.cache/` (including `.cache/phase24-owner-intake/` and `.cache/phase21-intake/`) is excluded from ordinary backup archives and blocked by manifest validation tests.
- **No Credential Leakage in Manifests:** `filesExcluded[]` logs only relative path, exclusion category, reason, and boolean existence — never secret values, token contents, or local credentials.
- **Diagnostic Log Hygiene:** `docs/phase18f-homepage/startup-logs/` and `chrome-profile/`, `scratch/`, `*.log`, `*.jsonl`, `*.tmp`, `*.bak` are excluded cleanly without deleting source files on disk.
- **Archive Safety Outside GitHub:** Backup `.tar` payloads, `backup-checksums.sha256`, and the 98 `C:\jwellery\photo` originals remain strictly outside `C:\jwellery\atelier-aurelia` and are never pushed to GitHub.

---

## 2. Path Traversal & Overwrite Safeguards

- **Protected Source Roots:** `C:\jwellery\atelier-aurelia`, `C:\jwellery\photo`, and `C:\jwellery\recovery` are protected via `Test-SafeDestinationPath()` and `isUnsafeDestinationPath()`. Both backup and restore scripts reject any target path equal to, inside, or an ancestor of those protected roots.
- **Relative Path Traversal Enforcement:** `isTraversalOrUnsafeRelativePath()` rejects `..`, null bytes, drive-qualified entries, UNC paths (`\\`), and leading slashes in `filesIncluded[]` and during `verifyRestoredFiles()`.
- **Non-Destructive Backup Creation:** `[System.IO.File]::Copy(..., $false)` refuses to overwrite existing files, unique timestamp folders preserve all prior backups, and symbolic links/junctions (`ReparsePoint`) are skipped cleanly.

---

## 3. Known Security Limitation (Encryption at Rest)

- **BitLocker Verification (`C:\`):** `Get-BitLockerVolume` returned `Access denied` in the non-elevated session; internal disk encryption is therefore reported as **unverified**.
- **Archive Format:** `atelier-aurelia-backup.zip` is created as an **unencrypted** UTF-8 ZIP archive. External `CLASS A` drives and `CLASS B` remote storage must be hardware- or client-side encrypted by the owner (with recovery keys stored off-machine) before storing sensitive project or private intake copies.
