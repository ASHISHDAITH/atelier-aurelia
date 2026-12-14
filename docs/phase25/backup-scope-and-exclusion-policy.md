# Phase 25 — Backup Scope & Security Exclusion Policy

**Module:** [`scripts/phase25/backup-common.psm1`](file:///C:/jwellery/atelier-aurelia/scripts/phase25/backup-common.psm1)**Manifest Validator:** [`scripts/phase25/validate-backup-manifest.mjs`](file:///C:/jwellery/atelier-aurelia/scripts/phase25/validate-backup-manifest.mjs)

---

## 1. Included Backup Scope

| Stream | Source Path | Protection Details |
| --- | --- | --- |
| **A. Application Source & Config** | `C:\jwellery\atelier-aurelia` (`repo/`) | `app/`, `components/`, `lib/`, `scripts/`, `docs/`, `.agents/`, `public/media/`, `skills-lock.json`, `package.json`, `package-lock.json`, `proxy.ts`, `tsconfig.json`, `next.config.ts`, tests, and non-secret project config. |
| **B. Complete Git History & Refs** | `git bundle create ... --all` (`git-bundle/atelier-aurelia.bundle`) | Captures every commit, tag, and branch (`feat/phase-4c-private-selection`, `main`) in one portable verifiable Git bundle without archiving transient `.git` lockfiles. |
| **C. Master Photography Library** | `C:\jwellery\photo` (`photo/`) | All **`98` master originals (`123,835,703` bytes)** copied byte-for-byte via strictly read-only `[System.IO.File]::Copy` with zero edits, resizing, renaming, or optimization. |
| **D. Existing Recovery & Baselines** | `C:\jwellery\recovery` (`recovery/`) | Existing SHA-256 baseline CSVs, contact sheets, asset inventories (`67` files, `12,146,669` bytes), and recovery verification scripts (`Compare-MediaBackup.ps1`, `Test-RecoveryIntegrity.ps1`). Existing `.tar`/`.zip`/`.7z` files are skipped to prevent backup recursion. |
| **E. Agent Ecosystem** | `.agents/agents/`, `.agents/skills/`, `skills-lock.json` | All Phase 22 specialist agents, project skills, and reviewed upstream skill snapshots included inside `repo/`. |

---

## 2. Explicit Exclusion Policy (`Get-RepoExclusionMatch` & `shouldExcludeRelativePath`)

Excluded items are recorded in `backup-manifest.json` (`filesExcluded[]`) by path, category, reason, and detection flag **without ever copying secret values or credentials**:

| Pattern / Directory | Category | Reason |
| --- | --- | --- |
| `.env`, `.env.local`, `.env.production`, `.env.*` | `secret-env` | Environment variables and runtime secrets must never enter ordinary archives. |
| `*.key`, `*.pem`, `*.pfx`, `*.p12`, `*.crt`, `*.p8` | `secret-key` | Private signing/TLS keys and certificates excluded. |
| `.vercel/` | `local-auth-state` | Local deployment linkage and authentication metadata excluded. |
| `.cache/` (incl. `.cache/phase24-owner-intake/`, `.cache/phase21-intake/`, `.cache/phase22-vendor/`) | `private-cache` | Private owner intake evidence, pending downloads, and vendor staging excluded. |
| `node_modules/` | `reproducible-deps` | Reproducible dependencies regenerated cleanly via `npm.cmd ci` from `package-lock.json`. |
| `.next/`, `tsconfig.tsbuildinfo` | `build-artifact` | Reproducible Next.js build cache excluded. |
| `docs/phase18f-homepage/startup-logs/` | `diagnostic-log` | Local machine startup logs excluded (preserved untouched on disk). |
| `chrome-profile/`, `scratch/`, `*.log`, `*.jsonl`, `*.tmp`, `*.bak` | `temp-qa` / `temp-file` | Temporary browser sessions, scratch artifacts, and transient logs excluded. |
| `.git/` (raw directory) | `git-metadata-bundled` | Replaced deterministically by portable `git-bundle/atelier-aurelia.bundle`. |
