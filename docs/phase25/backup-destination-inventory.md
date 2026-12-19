# Phase 25 — Backup Destination Inventory & Storage Audit

**Inspection Timestamp:** `2026-12-14T14:28:04Z`**Discovery Script:** [`scripts/phase25/discover-backup-targets.ps1`](file:///C:/jwellery/atelier-aurelia/scripts/phase25/discover-backup-targets.ps1)**Target Selection Decision:** **`BLOCKED — INDEPENDENT DESTINATION REQUIRED`**

---

## 1. Inspected Windows Storage Hardware (`Get-Disk` / `Get-PhysicalDisk` / `Get-Partition` / `Get-Volume`)

| Attribute | Observed Value |
| --- | --- |
| **Physical Disk ID** | Disk `0` (`DeviceId: 0`) |
| **Friendly Name / Model** | `NVMe EVMNV/512GB` |
| **Bus Type / Media Type** | `NVMe` / `SSD` (`IsSystem = True`, `IsBoot = True`) |
| **Total Disk Size** | `512,110,190,592` bytes (~`476.94 GiB`) |
| **Partitions on Disk 0** | Partition 1 EFI (`209,715,200` B), Partition 2 MSR (`16,777,216` B), Partition 3 `C:\` (`510,918,656,000` B), Partition 4 Recovery (`962,592,768` B) |
| **Mounted Volume** | `C:\` (`Fixed`, `NTFS`, `Healthy`) |
| **Volume Total / Free Space** | `510,918,651,904` B total / `294,883,815,424` B free (~`274.63 GiB`) |
| **BitLocker / Disk Encryption** | Unverified (`Get-BitLockerVolume` returned `Access denied` in non-elevated session) |

*(Note: Hardware serial numbers are excluded from committed documentation per Phase 25 security guidance.)*

---

## 2. Capacity Requirement Check

- **Estimated Complete Payload + Portable Git Bundle:** `350,142,002` bytes (`~333.9 MiB`)
  - Application working tree (excluding `node_modules`, `.next`, `.cache`, `.git`): `177,459,470` bytes
  - Master photographs (`C:\jwellery\photo`, `98` files): `123,835,703` bytes
  - Recovery artifacts (`C:\jwellery\recovery`, `67` files): `12,146,669` bytes
  - Git bundle + manifest allowance: `36,700,160` bytes
- **Required Destination Free Space (+15% Headroom):** `402,663,303` bytes (`~384.0 MiB`)

---

## 3. Destination Classification Results

| Destination / Path | Type | Classification | Eligible for Disaster Recovery? | Status & Notes |
| --- | --- | --- | --- | --- |
| **Separate Physical Disk / USB / Removable Storage** | N/A | **CLASS A — INDEPENDENT PHYSICAL BACKUP** | Yes | **NONE DETECTED (`0` devices connected).** |
| **`origin` (`https://github.com/ASHISHDAITH/atelier-aurelia`)** | Git Remote | **CLASS B — PARTIAL SOURCE ONLY** | Partial (code/docs/public media only) | Preserves committed Git branches (`feat/phase-4c-private-selection`, `main`), NOT the `98` master photos (`C:\jwellery\photo`), `C:\jwellery\recovery`, or `.cache/`. Full off-machine archive backup (`CLASS B`) is **unconfigured (`0` targets)**. |
| **Secondary Partition on Disk 0** | N/A | **CLASS C — SAME-MACHINE SECONDARY STORAGE** | No | **NONE (`0` secondary mounted volumes).** |
| **`C:\jwellery\recovery`** | Local Directory (Disk 0) | **CLASS D — LOCAL STAGING ONLY** | No | Same physical NVMe SSD (`Disk 0`) as source project and master photos. Never classified as an independent backup. |
| **`$env:TEMP\AtelierAurelia-Phase25-Staging`** | Local Staging (Disk 0) | **CLASS D — LOCAL STAGING ONLY** | No | Used solely for local verification and restore-drill validation (`BLOCKED — INDEPENDENT DESTINATION REQUIRED`). |
