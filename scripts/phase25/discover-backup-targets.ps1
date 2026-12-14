param(
  [string]$ProjectRoot = "C:\jwellery\atelier-aurelia",
  [string]$PhotoRoot = "C:\jwellery\photo",
  [string]$RecoveryRoot = "C:\jwellery\recovery"
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

Import-Module (Join-Path $PSScriptRoot "backup-common.psm1") -Force

$repoBytes = 0L
$skipDirs = @(".git", ".next", "node_modules", ".cache", ".vercel", "chrome-profile", "scratch", "startup-logs")
foreach ($f in (Get-RecursiveSafeFiles -RootDir $ProjectRoot -SkipDirNames $skipDirs)) {
  $rel = $f.FullName.Substring($ProjectRoot.Length).TrimStart('\', '/')
  if (-not (Get-RepoExclusionMatch -RelativePath $rel).Excluded) {
    $repoBytes += $f.Length
  }
}

$photoBytes = 0L
$photoFiles = Get-RecursiveSafeFiles -RootDir $PhotoRoot
foreach ($f in $photoFiles) { $photoBytes += $f.Length }

$recoveryBytes = 0L
$recoveryFiles = Get-RecursiveSafeFiles -RootDir $RecoveryRoot
foreach ($f in $recoveryFiles) { $recoveryBytes += $f.Length }

# Add ~35 MiB allowance for portable git bundle + manifest overhead
$estimated = $repoBytes + $photoBytes + $recoveryBytes + 36700160L
$inventory = Get-StorageDestinationInventory -ProjectRoot $ProjectRoot -EstimatedBackupBytes $estimated

$output = [pscustomobject]@{
  scannedAt = (Get-Date).ToUniversalTime().ToString("yyyy-MM-ddTHH:mm:ssZ")
  sourceSizes = [pscustomobject]@{
    repoWorkingBytes = $repoBytes
    masterPhotoCount = $photoFiles.Count
    masterPhotoBytes = $photoBytes
    recoveryCount = $recoveryFiles.Count
    recoveryBytes = $recoveryBytes
    estimatedTotalArchiveBytes = $estimated
  }
  inventory = $inventory
}

$output | ConvertTo-Json -Depth 6
