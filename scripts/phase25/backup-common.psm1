Set-StrictMode -Version Latest

function Get-ProtectedSourceRoots {
  return @(
    "C:\jwellery\atelier-aurelia",
    "C:\jwellery\photo",
    "C:\jwellery\recovery"
  )
}

function Test-SafeDestinationPath {
  param(
    [Parameter(Mandatory = $true)][string]$PathToCheck,
    [string[]]$ProtectedRoots = (Get-ProtectedSourceRoots)
  )
  if ([string]::IsNullOrWhiteSpace($PathToCheck)) { return $false }
  if ($PathToCheck.Contains("..")) { return $false }
  if ($PathToCheck.StartsWith("\\")) { return $false }
  if (-not [System.IO.Path]::IsPathRooted($PathToCheck)) { return $false }

  $full = [System.IO.Path]::GetFullPath($PathToCheck).TrimEnd('\', '/').ToLowerInvariant()
  foreach ($root in $ProtectedRoots) {
    $normRoot = [System.IO.Path]::GetFullPath($root).TrimEnd('\', '/').ToLowerInvariant()
    if ($full -eq $normRoot -or $full.StartsWith("$normRoot\") -or $normRoot.StartsWith("$full\")) {
      return $false
    }
  }
  return $true
}

function Get-RepoExclusionMatch {
  param([Parameter(Mandatory = $true)][string]$RelativePath)
  $norm = ($RelativePath -replace '\\', '/').TrimStart('./')

  if ($norm -match '^\.git(/|$)') { return @{ Excluded = $true; Reason = "Raw .git internals replaced by portable git bundle"; Category = "git-metadata-bundled" } }
  if ($norm -match '(^|/)\.env(\.|$)') { return @{ Excluded = $true; Reason = "Environment secret file excluded"; Category = "secret-env" } }
  if ($norm -match '\.(key|pem|pfx|p12|crt|p8)$') { return @{ Excluded = $true; Reason = "Private key/certificate material excluded"; Category = "secret-key" } }
  if ($norm -match '(^|/)\.vercel(/|$)') { return @{ Excluded = $true; Reason = "Vercel local state/token directory excluded"; Category = "local-auth-state" } }
  if ($norm -match '(^|/)\.cache(/|$)') { return @{ Excluded = $true; Reason = "Gitignored private intake/vendor cache excluded"; Category = "private-cache" } }
  if ($norm -match '(^|/)node_modules(/|$)') { return @{ Excluded = $true; Reason = "Reproducible npm packages excluded (restored via npm ci)"; Category = "reproducible-deps" } }
  if ($norm -match '(^|/)\.next(/|$)' -or $norm -eq 'tsconfig.tsbuildinfo') { return @{ Excluded = $true; Reason = "Reproducible build output excluded"; Category = "build-artifact" } }
  if ($norm -match '(^|/)docs/phase18f-homepage/startup-logs(/|$)') { return @{ Excluded = $true; Reason = "Local diagnostic server startup log excluded"; Category = "diagnostic-log" } }
  if ($norm -match '(^|/)(chrome-profile|scratch)(/|$)') { return @{ Excluded = $true; Reason = "Temporary QA/scratch artifact excluded"; Category = "temp-qa" } }
  if ($norm -match '\.(log|jsonl|tmp|bak)$') { return @{ Excluded = $true; Reason = "Transient log or temp file excluded"; Category = "temp-file" } }

  return @{ Excluded = $false; Reason = $null; Category = $null }
}

function Get-RecursiveSafeFiles {
  param(
    [Parameter(Mandatory = $true)][string]$RootDir,
    [string[]]$SkipDirNames = @()
  )
  $results = New-Object System.Collections.Generic.List[System.IO.FileInfo]
  if (-not (Test-Path -LiteralPath $RootDir)) { return $results }

  $skipSet = New-Object 'System.Collections.Generic.HashSet[string]' ([System.StringComparer]::OrdinalIgnoreCase)
  foreach ($name in $SkipDirNames) { [void]$skipSet.Add($name) }

  $stack = New-Object System.Collections.Generic.Stack[System.IO.DirectoryInfo]
  $stack.Push((Get-Item -LiteralPath $RootDir))

  while ($stack.Count -gt 0) {
    $dir = $stack.Pop()
    if (($dir.Attributes -band [System.IO.FileAttributes]::ReparsePoint) -ne 0) { continue }
    foreach ($sub in $dir.GetDirectories()) {
      if ($skipSet.Contains($sub.Name)) { continue }
      if (($sub.Attributes -band [System.IO.FileAttributes]::ReparsePoint) -eq 0) {
        $stack.Push($sub)
      }
    }
    foreach ($file in $dir.GetFiles()) {
      if (($file.Attributes -band [System.IO.FileAttributes]::ReparsePoint) -eq 0) {
        $results.Add($file)
      }
    }
  }
  return $results
}

function Get-StorageDestinationInventory {
  param(
    [string]$ProjectRoot = "C:\jwellery\atelier-aurelia",
    [long]$EstimatedBackupBytes = 320000000
  )

  $projectDriveLetter = ([System.IO.Path]::GetPathRoot($ProjectRoot)).Substring(0, 1).ToUpperInvariant()
  $requiredWithHeadroom = [long][Math]::Ceiling($EstimatedBackupBytes * 1.15)

  $cimAvailable = $false
  $partitions = @()
  $disks = @()
  $volumes = @()
  try {
    $partitions = @(Get-Partition -ErrorAction Stop)
    $disks = @(Get-Disk -ErrorAction Stop)
    $volumes = @(Get-Volume -ErrorAction Stop)
    $cimAvailable = $true
  } catch {
    $cimAvailable = $false
  }

  $systemDiskNumber = $null
  if ($cimAvailable) {
    $sysPart = $partitions | Where-Object { $_.DriveLetter -eq $projectDriveLetter } | Select-Object -First 1
    if ($null -ne $sysPart) { $systemDiskNumber = $sysPart.DiskNumber }
  }

  $drives = [System.IO.DriveInfo]::GetDrives()
  $inventory = New-Object System.Collections.Generic.List[object]

  foreach ($d in $drives) {
    $letter = $d.Name.Substring(0, 1).ToUpperInvariant()
    $free = 0L
    $total = 0L
    $format = "UNKNOWN"
    $label = ""
    if ($d.IsReady) {
      $free = [long]$d.AvailableFreeSpace
      $total = [long]$d.TotalSize
      $format = $d.DriveFormat
      $label = $d.VolumeLabel
    }

    $diskNum = $null
    $busType = "UNKNOWN"
    $model = "UNKNOWN"
    $isSystem = ($letter -eq $projectDriveLetter)
    if ($cimAvailable) {
      $p = $partitions | Where-Object { $_.DriveLetter -eq $letter } | Select-Object -First 1
      if ($null -ne $p) {
        $diskNum = $p.DiskNumber
        $disk = $disks | Where-Object { $_.Number -eq $diskNum } | Select-Object -First 1
        if ($null -ne $disk) {
          $busType = [string]$disk.BusType
          $model = [string]$disk.FriendlyName
          $isSystem = [bool]$disk.IsSystem
        }
      }
    }

    $classification = "CLASS D"
    if ($d.DriveType -eq [System.IO.DriveType]::Network) {
      $classification = "CLASS B"
    } elseif ($null -ne $systemDiskNumber -and $null -ne $diskNum -and $diskNum -ne $systemDiskNumber) {
      $classification = "CLASS A"
    } elseif ($d.DriveType -eq [System.IO.DriveType]::Removable -and $letter -ne $projectDriveLetter) {
      $classification = "CLASS A"
    } elseif ($letter -ne $projectDriveLetter) {
      $classification = "CLASS C"
    } else {
      $classification = "CLASS D"
    }

    $meetsCapacity = ($d.IsReady -and ($free -ge $requiredWithHeadroom))
    $inventory.Add([pscustomobject]@{
      driveLetter = $letter
      root = $d.Name
      volumeLabel = $label
      driveType = [string]$d.DriveType
      fileSystem = $format
      isReady = $d.IsReady
      diskNumber = $diskNum
      busType = $busType
      model = $model
      isSystemOrBootDrive = $isSystem
      totalBytes = $total
      freeBytes = $free
      requiredWithHeadroomBytes = $requiredWithHeadroom
      meetsCapacity = $meetsCapacity
      classification = $classification
    })
  }

  $classACandidates = @($inventory | Where-Object { $_.classification -eq "CLASS A" -and $_.isReady -and $_.meetsCapacity })
  $selectedTarget = $null
  $selectionStatus = "BLOCKED — INDEPENDENT DESTINATION REQUIRED"

  if ($classACandidates.Count -eq 1) {
    $selectedTarget = $classACandidates[0]
    $selectionStatus = "SELECTED — CLASS A"
  } elseif ($classACandidates.Count -gt 1) {
    $preferred = @($classACandidates | Where-Object { $_.volumeLabel -match 'backup|aurelia|external' })
    if ($preferred.Count -eq 1) {
      $selectedTarget = $preferred[0]
      $selectionStatus = "SELECTED — CLASS A (LABELLED BACKUP)"
    } else {
      $selectedTarget = ($classACandidates | Sort-Object -Property freeBytes -Descending | Select-Object -First 1)
      $selectionStatus = "SELECTED — CLASS A (LARGEST AVAILABLE)"
    }
  }

  return New-Object psobject -Property ([ordered]@{
    cimStorageAvailable = $cimAvailable
    estimatedBackupBytes = $EstimatedBackupBytes
    requiredWith15PctHeadroomBytes = $requiredWithHeadroom
    selectionStatus = $selectionStatus
    selectedTarget = $selectedTarget
    drives = $inventory.ToArray()
    note = "Same-machine paths such as C:\jwellery\recovery are CLASS D local staging only and never qualify as independent disaster-recovery backups."
  })
}

Export-ModuleMember -Function Get-ProtectedSourceRoots, Test-SafeDestinationPath, Get-RepoExclusionMatch, Get-RecursiveSafeFiles, Get-StorageDestinationInventory
