# Phase 25 — Backup Manifest Schema & Checksum Specification

**Schema Version:** `2026-12-14.phase25.v1`**Validator:** [`scripts/phase25/validate-backup-manifest.mjs`](file:///C:/jwellery/atelier-aurelia/scripts/phase25/validate-backup-manifest.mjs)

---

## 1. Required Output Files Per Backup Run

Each timestamped backup directory contains:
1. `backup-manifest.json` — Complete machine-readable manifest adhering to the schema below.
2. `backup-checksums.sha256` — Standard `SHA256 *relative/path` manifest for independent CLI or cross-platform verification.
3. `backup-verification-report.json` — Read-after-write verification metrics, ZIP entry count, archive SHA-256, and master photo reconciliation count.
4. `atelier-aurelia-backup.zip` — Portable UTF-8 ZIP archive (`NoCompression`) of `payload/` (`repo/`, `git-bundle/`, `photo/`, `recovery/`).

---

## 2. Required `backup-manifest.json` Fields

| Field | Type / Constraint | Purpose |
| --- | --- | --- |
| `schemaVersion` | Non-empty string (`2026-12-14.phase25.v1`) | Enforces manifest parser compatibility. |
| `backupId` | Non-empty string (`AA-BKP-<stamp>`) | Unique run identifier. |
| `timestamp` | UTC ISO-8601 string | Creation timestamp. |
| `projectName` | `"Atelier Aurelia"` | Canonical workspace identifier. |
| `repositoryUrl` | Remote URL string | Origin repository reference. |
| `branch` / `gitHead` | Non-empty strings | Exact Git branch and full 40-char commit SHA. |
| `sourceRoots` | Non-empty string array | `[projectRoot, photoRoot, recoveryRoot]`. |
| `destination` | Absolute safe path | Checked against protected source roots (`atelier-aurelia`, `photo`, `recovery`). |
| `destinationClassification` | `CLASS A` \| `CLASS B` \| `CLASS C` \| `CLASS D` | Explicit physical/remote independence class. |
| `filesIncluded` | Non-empty array of `{ relativePath, bytes, sha256 }` | Unique, traversal-free relative paths, non-negative integer sizes, 64-hex uppercase SHA-256 digests; blocked against excluded secret/cache patterns. |
| `filesExcluded` | Array of `{ relativePath, reason, category, detected }` | Audit trail of excluded secrets/caches without storing secret values. |
| `fileCount` / `totalBytes` | Integers | Must strictly equal `filesIncluded.length` and exact sum of `bytes`. |
| `archiveSizeBytes` | Integer | Actual byte length of `atelier-aurelia-backup.zip`. |
| `verificationTimestamp` / `verificationResult` | ISO timestamp + `PASS`/`PENDING`/`INTERRUPTED` | `INTERRUPTED` status fails validation automatically. |
| `restoreDrillResult` | `PASS`/`PENDING` | Updated after successful `restore-drill.ps1`. |
