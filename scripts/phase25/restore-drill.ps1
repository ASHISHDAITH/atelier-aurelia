param(
  [Parameter(Mandatory = $true)][string]$BackupDirectory,
  [string]$RestoreRoot = (Join-Path $env:TEMP "aa-p25-r"),
  [switch]$RunAppChecks,
  [switch]$KeepRestoredDirectory
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

Import-Module (Join-Path $PSScriptRoot "backup-common.psm1") -Force

if (-not (Test-SafeDestinationPath -PathToCheck $RestoreRoot)) {
  throw "Unsafe RestoreRoot path rejected: $RestoreRoot"
}

$archivePath = Join-Path $BackupDirectory "atelier-aurelia-backup.zip"
$manifestPath = Join-Path $BackupDirectory "backup-manifest.json"
if (-not (Test-Path -LiteralPath $archivePath)) { throw "Missing archive: $archivePath" }
if (-not (Test-Path -LiteralPath $manifestPath)) { throw "Missing manifest: $manifestPath" }

if (Test-Path -LiteralPath $RestoreRoot) {
  & node -e "import { rmSync } from 'node:fs'; rmSync(process.argv[1], { recursive: true, force: true });" --input-type=module $RestoreRoot
}
New-Item -ItemType Directory -Path $RestoreRoot -Force | Out-Null

$appChecks = [ordered]@{
  ran = [bool]$RunAppChecks
  npmCi = "SKIPPED"
  lint = "SKIPPED"
  typecheck = "SKIPPED"
  test = "SKIPPED"
  build = "SKIPPED"
  notes = ""
}

try {
  Add-Type -AssemblyName System.IO.Compression.FileSystem
  [System.IO.Compression.ZipFile]::ExtractToDirectory($archivePath, $RestoreRoot, [System.Text.Encoding]::UTF8)

  $restoredPayload = Join-Path $RestoreRoot "payload"
  $validatorScript = Join-Path $PSScriptRoot "validate-backup-manifest.mjs"
  $valOut = & node $validatorScript $manifestPath $restoredPayload
  if ($LASTEXITCODE -ne 0) { throw "Restored payload validation failed: $valOut" }

  # Verify git bundle and cloned HEAD commit
  $bundleFile = Join-Path $restoredPayload "git-bundle\atelier-aurelia.bundle"
  $gitTestDir = Join-Path $RestoreRoot "git-clone-verify"
  & git bundle verify $bundleFile | Out-Null
  if ($LASTEXITCODE -ne 0) { throw "git bundle verify failed" }
  & git clone $bundleFile $gitTestDir --quiet
  if ($LASTEXITCODE -ne 0) { throw "git clone from bundle failed" }
  $clonedHead = (& git -C $gitTestDir rev-parse HEAD).Trim()

  # Verify all 98 master photos against untouched C:\jwellery\photo
  $livePhotos = Get-RecursiveSafeFiles -RootDir "C:\jwellery\photo"
  $restoredPhotoMismatch = 0
  foreach ($lp in $livePhotos) {
    $rel = $lp.FullName.Substring("C:\jwellery\photo".Length).TrimStart('\', '/')
    $rp = Join-Path (Join-Path $restoredPayload "photo") $rel
    if (-not (Test-Path -LiteralPath $rp)) { $restoredPhotoMismatch++; continue }
    $h1 = (Get-FileHash -LiteralPath $lp.FullName -Algorithm SHA256).Hash
    $h2 = (Get-FileHash -LiteralPath $rp -Algorithm SHA256).Hash
    if ($h1 -ne $h2) { $restoredPhotoMismatch++ }
  }
  if ($restoredPhotoMismatch -ne 0) {
    throw "Restored master photo verification failed with $restoredPhotoMismatch mismatches"
  }

  $utf8NoBom = New-Object System.Text.UTF8Encoding($false)
  $manifest = ([System.IO.File]::ReadAllText($manifestPath, $utf8NoBom)) | ConvertFrom-Json
  if ($clonedHead -ne $manifest.gitHead) {
    throw "Restored git HEAD ($clonedHead) does not match manifest ($($manifest.gitHead))"
  }

  if ($RunAppChecks) {
    $restoredRepo = Join-Path $restoredPayload "repo"
    Push-Location $restoredRepo
    $prevEap = $ErrorActionPreference
    $ErrorActionPreference = "Continue"
    try {
      & npm.cmd ci --prefer-offline 2>&1 | Out-Null
      if ($LASTEXITCODE -ne 0) {
        $appChecks.npmCi = "FAILED (exit $LASTEXITCODE)"
        $appChecks.notes = "npm ci failed in isolated restore directory (offline cache miss or registry/network restriction)."
      } else {
        $appChecks.npmCi = "PASS"
        & npm.cmd run lint 2>&1 | Out-Null; $appChecks.lint = if ($LASTEXITCODE -eq 0) { "PASS" } else { "FAILED ($LASTEXITCODE)" }
        & npm.cmd run typecheck 2>&1 | Out-Null; $appChecks.typecheck = if ($LASTEXITCODE -eq 0) { "PASS" } else { "FAILED ($LASTEXITCODE)" }
        & npm.cmd test 2>&1 | Out-Null; $appChecks.test = if ($LASTEXITCODE -eq 0) { "PASS" } else { "FAILED ($LASTEXITCODE)" }
        & npm.cmd run build 2>&1 | Out-Null; $appChecks.build = if ($LASTEXITCODE -eq 0) { "PASS" } else { "FAILED ($LASTEXITCODE)" }
      }
    } finally {
      $ErrorActionPreference = $prevEap
      Pop-Location
    }
  }

  $manifest.restoreDrillResult = "PASS"
  [System.IO.File]::WriteAllText($manifestPath, ($manifest | ConvertTo-Json -Depth 8), $utf8NoBom)

  (New-Object psobject -Property ([ordered]@{
    drillExecutedAt = (Get-Date).ToUniversalTime().ToString("yyyy-MM-ddTHH:mm:ssZ")
    backupDirectory = $BackupDirectory
    restoreTestDirectory = $RestoreRoot
    destinationClassification = $manifest.destinationClassification
    filesRestoredAndHashed = $manifest.fileCount
    totalBytesRestored = $manifest.totalBytes
    masterPhotosVerified = $livePhotos.Count
    masterPhotoMismatches = $restoredPhotoMismatch
    gitBundleVerifiedHead = $clonedHead
    appChecks = $appChecks
    restoreDrillStatus = "PASS"
    cleanedUpRestoreTempDir = (-not $KeepRestoredDirectory)
  })) | ConvertTo-Json -Depth 6
} finally {
  if ((-not $KeepRestoredDirectory) -and (Test-Path -LiteralPath $RestoreRoot)) {
    & node -e "import { rmSync } from 'node:fs'; rmSync(process.argv[1], { recursive: true, force: true });" --input-type=module $RestoreRoot
  }
}
