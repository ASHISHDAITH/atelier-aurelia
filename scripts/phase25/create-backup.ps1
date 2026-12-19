param(
  [string]$DestinationRoot,
  [switch]$AllowLocalStaging,
  [switch]$DryRun,
  [string]$ProjectRoot = "C:\jwellery\atelier-aurelia",
  [string]$PhotoRoot = "C:\jwellery\photo",
  [string]$RecoveryRoot = "C:\jwellery\recovery"
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

Import-Module (Join-Path $PSScriptRoot "backup-common.psm1") -Force

$repoFiles = New-Object System.Collections.Generic.List[object]
$excludedFiles = New-Object System.Collections.Generic.List[object]
$repoBytes = 0L

$skipDirs = @(".git", ".next", "node_modules", ".cache", ".vercel", "chrome-profile", "scratch", "startup-logs")
foreach ($knownEx in @(
  @{ path = "repo/.git"; reason = "Raw .git internals replaced by portable git bundle"; category = "git-metadata-bundled" },
  @{ path = "repo/node_modules"; reason = "Reproducible npm packages excluded (restored via npm ci)"; category = "reproducible-deps" },
  @{ path = "repo/.next"; reason = "Reproducible build output excluded"; category = "build-artifact" },
  @{ path = "repo/.cache"; reason = "Gitignored private intake/vendor cache excluded"; category = "private-cache" },
  @{ path = "repo/.vercel"; reason = "Vercel local state/token directory excluded"; category = "local-auth-state" },
  @{ path = "repo/docs/phase18f-homepage/startup-logs"; reason = "Local diagnostic server startup log excluded"; category = "diagnostic-log" }
)) {
  $localCheck = Join-Path $ProjectRoot (($knownEx.path -replace '^repo/', '') -replace '/', '\')
  $excludedFiles.Add([pscustomobject]@{
    relativePath = $knownEx.path
    reason = $knownEx.reason
    category = $knownEx.category
    detected = (Test-Path -LiteralPath $localCheck)
  })
}

foreach ($f in (Get-RecursiveSafeFiles -RootDir $ProjectRoot -SkipDirNames $skipDirs)) {
  $rel = ($f.FullName.Substring($ProjectRoot.Length).TrimStart('\', '/') -replace '\\', '/')
  $ex = Get-RepoExclusionMatch -RelativePath $rel
  if ($ex.Excluded) {
    $excludedFiles.Add([pscustomobject]@{
      relativePath = "repo/$rel"
      reason = $ex.Reason
      category = $ex.Category
      detected = $true
    })
  } else {
    $repoBytes += $f.Length
    $repoFiles.Add([pscustomobject]@{ source = $f.FullName; rel = "repo/$rel"; bytes = $f.Length })
  }
}

$photoFiles = Get-RecursiveSafeFiles -RootDir $PhotoRoot
$photoBytes = 0L
foreach ($f in $photoFiles) { $photoBytes += $f.Length }

$recoveryFiles = Get-RecursiveSafeFiles -RootDir $RecoveryRoot
$recoveryBytes = 0L
$recoveryFiltered = New-Object System.Collections.Generic.List[object]
foreach ($f in $recoveryFiles) {
  $rel = ($f.FullName.Substring($RecoveryRoot.Length).TrimStart('\', '/') -replace '\\', '/')
  if ($rel -match '\.(tar|zip|7z)$') {
    $excludedFiles.Add([pscustomobject]@{
      relativePath = "recovery/$rel"
      reason = "Skipped existing archive file to avoid backup recursion"
      category = "backup-recursion-guard"
      detected = $true
    })
  } else {
    $recoveryBytes += $f.Length
    $recoveryFiltered.Add([pscustomobject]@{ source = $f.FullName; rel = "recovery/$rel"; bytes = $f.Length })
  }
}

$estimatedBytes = $repoBytes + $photoBytes + $recoveryBytes + 36700160L
$inventory = Get-StorageDestinationInventory -ProjectRoot $ProjectRoot -EstimatedBackupBytes $estimatedBytes

$destClassification = "CLASS D"
$selectedRoot = $DestinationRoot

if ([string]::IsNullOrWhiteSpace($selectedRoot)) {
  if ($null -ne $inventory.selectedTarget) {
    $selectedRoot = $inventory.selectedTarget.root
    $destClassification = $inventory.selectedTarget.classification
  } elseif ($AllowLocalStaging) {
    $selectedRoot = Join-Path $env:TEMP "AtelierAurelia-Phase25-Staging"
    $destClassification = "CLASS D"
  } else {
    $result = [pscustomobject]@{
      status = "BLOCKED — INDEPENDENT DESTINATION REQUIRED"
      dryRun = [bool]$DryRun
      estimatedBackupBytes = $estimatedBytes
      requiredWith15PctHeadroomBytes = $inventory.requiredWith15PctHeadroomBytes
      inventory = $inventory
    }
    $result | ConvertTo-Json -Depth 6
    if (-not $DryRun) { exit 2 }
    exit 0
  }
} else {
  if (-not (Test-SafeDestinationPath -PathToCheck $selectedRoot)) {
    throw "Unsafe destination root rejected: $selectedRoot"
  }
  $driveLetter = ([System.IO.Path]::GetPathRoot($selectedRoot)).Substring(0, 1).ToUpperInvariant()
  $matchedDrive = $inventory.drives | Where-Object { $_.driveLetter -eq $driveLetter } | Select-Object -First 1
  if ($null -ne $matchedDrive) { $destClassification = $matchedDrive.classification }
}

if (-not (Test-SafeDestinationPath -PathToCheck $selectedRoot)) {
  throw "Unsafe destination root rejected: $selectedRoot"
}

$driveInfo = New-Object System.IO.DriveInfo(([System.IO.Path]::GetPathRoot($selectedRoot)))
if (-not $driveInfo.IsReady) { throw "Destination drive is not ready: $selectedRoot" }
if ($driveInfo.AvailableFreeSpace -lt $inventory.requiredWith15PctHeadroomBytes) {
  throw "Insufficient free space on $selectedRoot. Free=$($driveInfo.AvailableFreeSpace), Required=$($inventory.requiredWith15PctHeadroomBytes)"
}

$stamp = (Get-Date).ToUniversalTime().ToString("yyyy-MM-dd_HHmmss")
$backupContainer = Join-Path $selectedRoot "AtelierAurelia-Backups"
$backupDir = Join-Path $backupContainer $stamp
$suffix = 1
while (Test-Path -LiteralPath $backupDir) {
  $backupDir = Join-Path $backupContainer "$stamp-$suffix"
  $suffix++
}

if ($DryRun) {
  [pscustomobject]@{
    status = "DRY_RUN_READY"
    destinationClassification = $destClassification
    plannedBackupDirectory = $backupDir
    repoFileCount = $repoFiles.Count
    masterPhotoCount = $photoFiles.Count
    recoveryFileCount = $recoveryFiltered.Count
    excludedCount = $excludedFiles.Count
    estimatedBackupBytes = $estimatedBytes
    requiredWith15PctHeadroomBytes = $inventory.requiredWith15PctHeadroomBytes
    availableFreeBytes = $driveInfo.AvailableFreeSpace
  } | ConvertTo-Json -Depth 6
  exit 0
}

$payloadDir = Join-Path $backupDir "payload"
New-Item -ItemType Directory -Path $payloadDir -Force | Out-Null

# Capture current Git state and create portable git bundle
$branch = (& git -C $ProjectRoot branch --show-current).Trim()
$gitHead = (& git -C $ProjectRoot rev-parse HEAD).Trim()
$bundleDir = Join-Path $payloadDir "git-bundle"
New-Item -ItemType Directory -Path $bundleDir -Force | Out-Null
$bundlePath = Join-Path $bundleDir "atelier-aurelia.bundle"
& git -C $ProjectRoot bundle create $bundlePath --all
if ($LASTEXITCODE -ne 0) { throw "git bundle create failed" }

# Copy repository files, untouched master photos, and recovery materials cleanly
foreach ($item in $repoFiles) {
  $destFile = Join-Path $payloadDir ($item.rel -replace '/', '\')
  $parent = Split-Path -Path $destFile -Parent
  if (-not (Test-Path -LiteralPath $parent)) { New-Item -ItemType Directory -Path $parent -Force | Out-Null }
  [System.IO.File]::Copy($item.source, $destFile, $false)
}
foreach ($pf in $photoFiles) {
  $rel = ($pf.FullName.Substring($PhotoRoot.Length).TrimStart('\', '/') -replace '\\', '/')
  $destFile = Join-Path $payloadDir ("photo/$rel" -replace '/', '\')
  $parent = Split-Path -Path $destFile -Parent
  if (-not (Test-Path -LiteralPath $parent)) { New-Item -ItemType Directory -Path $parent -Force | Out-Null }
  [System.IO.File]::Copy($pf.FullName, $destFile, $false)
}
foreach ($rf in $recoveryFiltered) {
  $destFile = Join-Path $payloadDir ($rf.rel -replace '/', '\')
  $parent = Split-Path -Path $destFile -Parent
  if (-not (Test-Path -LiteralPath $parent)) { New-Item -ItemType Directory -Path $parent -Force | Out-Null }
  [System.IO.File]::Copy($rf.source, $destFile, $false)
}

# Build SHA-256 manifest of all payload files
$manifestEntries = New-Object System.Collections.Generic.List[object]
$checksumLines = New-Object System.Collections.Generic.List[string]
$totalBytes = 0L

foreach ($pf in (Get-RecursiveSafeFiles -RootDir $payloadDir | Sort-Object FullName)) {
  $rel = ($pf.FullName.Substring($payloadDir.Length).TrimStart('\', '/') -replace '\\', '/')
  $hash = (Get-FileHash -LiteralPath $pf.FullName -Algorithm SHA256).Hash.ToUpperInvariant()
  $totalBytes += $pf.Length
  $manifestEntries.Add([pscustomobject]@{
    relativePath = $rel
    bytes = $pf.Length
    sha256 = $hash
  })
  $checksumLines.Add("$hash *$rel")
}

Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem
$archivePath = Join-Path $backupDir "atelier-aurelia-backup.zip"
[System.IO.Compression.ZipFile]::CreateFromDirectory(
  $payloadDir,
  $archivePath,
  [System.IO.Compression.CompressionLevel]::NoCompression,
  $true,
  [System.Text.Encoding]::UTF8
)
$archiveSize = (Get-Item -LiteralPath $archivePath).Length

$manifest = New-Object psobject -Property ([ordered]@{
  schemaVersion = "2026-12-14.phase25.v1"
  backupId = "AA-BKP-$stamp"
  timestamp = (Get-Date).ToUniversalTime().ToString("yyyy-MM-ddTHH:mm:ssZ")
  projectName = "Atelier Aurelia"
  repositoryUrl = "https://github.com/ASHISHDAITH/atelier-aurelia"
  branch = $branch
  gitHead = $gitHead
  sourceRoots = @($ProjectRoot, $PhotoRoot, $RecoveryRoot)
  destination = $backupDir
  destinationClassification = $destClassification
  filesIncluded = $manifestEntries.ToArray()
  filesExcluded = $excludedFiles.ToArray()
  fileCount = $manifestEntries.Count
  totalBytes = $totalBytes
  archiveSizeBytes = $archiveSize
  verificationTimestamp = (Get-Date).ToUniversalTime().ToString("yyyy-MM-ddTHH:mm:ssZ")
  verificationResult = "PENDING"
  restoreDrillResult = "PENDING"
})

$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
$manifestPath = Join-Path $backupDir "backup-manifest.json"
$checksumsPath = Join-Path $backupDir "backup-checksums.sha256"
[System.IO.File]::WriteAllText($manifestPath, ($manifest | ConvertTo-Json -Depth 8), $utf8NoBom)
[System.IO.File]::WriteAllLines($checksumsPath, $checksumLines.ToArray(), $utf8NoBom)

# Run immediate read-after-write verification
& (Join-Path $PSScriptRoot "verify-backup.ps1") -BackupDirectory $backupDir
if ($LASTEXITCODE -ne 0) { throw "Post-backup verification failed" }
