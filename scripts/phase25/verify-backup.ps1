param(
  [Parameter(Mandatory = $true)][string]$BackupDirectory
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

Import-Module (Join-Path $PSScriptRoot "backup-common.psm1") -Force

$manifestPath = Join-Path $BackupDirectory "backup-manifest.json"
$checksumsPath = Join-Path $BackupDirectory "backup-checksums.sha256"
$archivePath = Join-Path $BackupDirectory "atelier-aurelia-backup.zip"
$payloadDir = Join-Path $BackupDirectory "payload"
$reportPath = Join-Path $BackupDirectory "backup-verification-report.json"

if (-not (Test-Path -LiteralPath $manifestPath)) {
  throw "Missing manifest at $manifestPath"
}

$validatorScript = Join-Path $PSScriptRoot "validate-backup-manifest.mjs"
$nodeOutput = & node $validatorScript $manifestPath $payloadDir
if ($LASTEXITCODE -ne 0) {
  throw "Manifest or payload verification failed: $nodeOutput"
}

# Independently verify UTF-8 ZIP archive readability and entry count
Add-Type -AssemblyName System.IO.Compression.FileSystem
$archivePresent = Test-Path -LiteralPath $archivePath
$archiveBytes = 0L
$archiveSha256 = $null
$archiveEntryCount = 0
if ($archivePresent) {
  $archiveBytes = (Get-Item -LiteralPath $archivePath).Length
  $archiveSha256 = (Get-FileHash -LiteralPath $archivePath -Algorithm SHA256).Hash.ToUpperInvariant()
  $zip = [System.IO.Compression.ZipFile]::OpenRead($archivePath)
  try {
    $archiveEntryCount = $zip.Entries.Count
  } finally {
    $zip.Dispose()
  }
}

$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
$manifest = ([System.IO.File]::ReadAllText($manifestPath, $utf8NoBom)) | ConvertFrom-Json
$checksumLines = @([System.IO.File]::ReadAllLines($checksumsPath, $utf8NoBom) | Where-Object { $_.Trim() -ne "" })

# Compare backup master photos byte-for-byte against live read-only C:\jwellery\photo
$livePhotos = Get-RecursiveSafeFiles -RootDir "C:\jwellery\photo"
$photoMismatch = 0
foreach ($lp in $livePhotos) {
  $rel = $lp.FullName.Substring("C:\jwellery\photo".Length).TrimStart('\', '/')
  $bakPhoto = Join-Path (Join-Path $payloadDir "photo") $rel
  if (-not (Test-Path -LiteralPath $bakPhoto)) { $photoMismatch++; continue }
  $h1 = (Get-FileHash -LiteralPath $lp.FullName -Algorithm SHA256).Hash
  $h2 = (Get-FileHash -LiteralPath $bakPhoto -Algorithm SHA256).Hash
  if ($h1 -ne $h2) { $photoMismatch++ }
}

if ($photoMismatch -ne 0) {
  throw "Master photo verification failed: $photoMismatch mismatches or missing files."
}

$manifest.verificationTimestamp = (Get-Date).ToUniversalTime().ToString("yyyy-MM-ddTHH:mm:ssZ")
$manifest.verificationResult = "PASS"
[System.IO.File]::WriteAllText($manifestPath, ($manifest | ConvertTo-Json -Depth 8), $utf8NoBom)

$report = New-Object psobject -Property ([ordered]@{
  verifiedAt = $manifest.verificationTimestamp
  backupId = $manifest.backupId
  backupDirectory = $BackupDirectory
  destinationClassification = $manifest.destinationClassification
  fileCountVerified = $manifest.fileCount
  totalBytesVerified = $manifest.totalBytes
  checksumRows = $checksumLines.Count
  archivePresent = $archivePresent
  archiveBytes = $archiveBytes
  archiveSha256 = $archiveSha256
  archiveEntryCount = $archiveEntryCount
  masterPhotoVerifiedCount = $livePhotos.Count
  masterPhotoMismatches = $photoMismatch
  verificationResult = "PASS"
})

[System.IO.File]::WriteAllText($reportPath, ($report | ConvertTo-Json -Depth 6), $utf8NoBom)
$report | ConvertTo-Json -Depth 6
