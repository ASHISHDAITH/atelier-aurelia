[CmdletBinding()]
param(
    [string]$ProjectRoot = 'C:\jwellery\atelier-aurelia',
    [string]$ExpectedBuildId = 'ctwczzoptvChvBgXr3wrZ',
    [string]$ExpectedTitle = ('Atelier Aurelia ' + [char]0x2014 + ' The House of Light'),
    [int]$StartupTimeoutSeconds = 35
)

$ErrorActionPreference = 'Stop'
$previousBuildId = '9O720_wfNHZcSGkzJy8K5'
$ProjectRoot = [System.IO.Path]::GetFullPath($ProjectRoot)
$buildIdPath = Join-Path $ProjectRoot '.next\BUILD_ID'
$nextCli = Join-Path $ProjectRoot 'node_modules\next\dist\bin\next'
$manifestPath = Join-Path $ProjectRoot ('.next\static\{0}\_buildManifest.js' -f $ExpectedBuildId)
$timestamp = Get-Date -Format 'yyyyMMdd-HHmmss-fff'
$logRoot = Join-Path $env:LOCALAPPDATA 'AtelierAurelia\Phase18F'
$runLogDirectory = Join-Path $logRoot $timestamp

if (-not (Test-Path -LiteralPath $ProjectRoot -PathType Container)) { throw "Project root not found: $ProjectRoot" }
if (-not (Test-Path -LiteralPath $buildIdPath -PathType Leaf)) { throw "Production BUILD_ID missing: $buildIdPath" }
if (-not (Test-Path -LiteralPath $nextCli -PathType Leaf)) { throw "Project Next.js entry point missing: $nextCli" }
if (-not (Test-Path -LiteralPath $manifestPath -PathType Leaf)) { throw "Expected build manifest missing: $manifestPath" }

$localBuildId = (Get-Content -LiteralPath $buildIdPath -Raw).Trim()
if ($localBuildId -cne $ExpectedBuildId) { throw "Build mismatch. Expected '$ExpectedBuildId'; found '$localBuildId'. No process started." }
if ($localBuildId -ceq $previousBuildId) { throw "Refusing previous build '$previousBuildId'." }

New-Item -ItemType Directory -Path $runLogDirectory -Force | Out-Null
$sessionLog = Join-Path $runLogDirectory 'launcher.log'
$stateLog = Join-Path $runLogDirectory 'verification.jsonl'

function Write-Log {
    param([string]$Message)
    $line = '{0} {1}' -f (Get-Date -Format 'yyyy-MM-ddTHH:mm:ss.fffK'), $Message
    Add-Content -LiteralPath $sessionLog -Value $line -Encoding UTF8
    Write-Host $line
}

function Write-State {
    param([hashtable]$State)
    ($State | ConvertTo-Json -Compress -Depth 5) | Add-Content -LiteralPath $stateLog -Encoding UTF8
}

function Get-PortListenerRows {
    param([int]$Port)
    $rows = @()
    $netstatLines = & netstat.exe -ano -p tcp 2>&1
    foreach ($line in $netstatLines) {
        if ($line -match '^\s*TCP\s+(\S+):(\d+)\s+(\S+)\s+(LISTENING)\s+(\d+)\s*$' -and [int]$Matches[2] -eq $Port) {
            $rows += [pscustomobject]@{ LocalAddress = $Matches[1]; Port = [int]$Matches[2]; RemoteAddress = $Matches[3]; State = $Matches[4]; PID = [int]$Matches[5]; Raw = $line.Trim() }
        }
    }
    return $rows
}

function Get-FreeLoopbackPort {
    $listener = New-Object System.Net.Sockets.TcpListener([System.Net.IPAddress]::Loopback, 0)
    try {
        $listener.Start()
        $port = ([System.Net.IPEndPoint]$listener.LocalEndpoint).Port
    } finally {
        $listener.Stop()
    }
    if (@(Get-PortListenerRows -Port $port).Count -gt 0) { throw "OS-assigned port $port is already listening; select another port." }
    return $port
}

function Get-ProcessStartIdentity {
    param([int]$Id)
    try {
        $process = Get-Process -Id $Id -ErrorAction Stop
        return [pscustomobject]@{ Process = $process; Name = $process.ProcessName; StartTime = $process.StartTime.ToUniversalTime().Ticks }
    } catch { return $null }
}

function Stop-OwnedProcess {
    param([int]$Id, [long]$StartTicks)
    $identity = Get-ProcessStartIdentity -Id $Id
    if ($null -eq $identity) { Write-Log "Cleanup: owned process PID $Id has already exited."; return }
    if ($identity.Name -ine 'node' -or $identity.StartTime -ne $StartTicks) {
        Write-Log "Cleanup refused: PID $Id no longer matches the captured Node process lifetime."
        return
    }
    $identity.Process.Kill()
    $identity.Process.WaitForExit(5000) | Out-Null
    Write-Log "Cleanup: stopped only launcher-owned Node PID $Id after PID and start-time match."
}

function Get-TailText {
    param([string]$Path, [int]$Lines = 16)
    if (Test-Path -LiteralPath $Path) {
        return ((Get-Content -LiteralPath $Path -Tail $Lines -ErrorAction SilentlyContinue) -join ' | ')
    }
    return ''
}

function Test-ExpectedBuildHttp {
    param([string]$Url, [string]$BuildId, [string]$Title, [string]$LocalManifestPath)
    $result = [ordered]@{ Url = $Url; HomepageStatus = $null; Title = $false; BuildIdInHtml = $false; PreviousBuildIdAbsent = $false; ManifestStatus = $null; ManifestHashMatches = $false; Error = $null }
    try {
        $homeResponse = Invoke-WebRequest -Uri $Url -UseBasicParsing -TimeoutSec 8 -Headers @{ 'Cache-Control' = 'no-cache'; Pragma = 'no-cache' }
        $result.HomepageStatus = [int]$homeResponse.StatusCode
        $homepageHtml = [string]$homeResponse.Content
        $result.Title = $homepageHtml.Contains("<title>$Title</title>")
        $result.BuildIdInHtml = $homepageHtml.Contains($BuildId)
        $result.PreviousBuildIdAbsent = -not $homepageHtml.Contains($previousBuildId)
        $manifestUrl = '{0}/_next/static/{1}/_buildManifest.js' -f $Url.TrimEnd('/'), $BuildId
        $manifest = Invoke-WebRequest -Uri $manifestUrl -UseBasicParsing -TimeoutSec 8 -Headers @{ 'Cache-Control' = 'no-cache' }
        $result.ManifestStatus = [int]$manifest.StatusCode
        $localHash = (Get-FileHash -LiteralPath $LocalManifestPath -Algorithm SHA256).Hash
        $servedHash = [System.Security.Cryptography.SHA256]::Create().ComputeHash([System.Text.Encoding]::UTF8.GetBytes([string]$manifest.Content))
        $servedHashHex = ([System.BitConverter]::ToString($servedHash)).Replace('-', '')
        $result.ManifestHashMatches = $servedHashHex -eq $localHash
    } catch { $result.Error = $_.Exception.Message }
    return [pscustomobject]$result
}

Write-Log "Phase 18F.4 startup recovery beginning. ProjectRoot=$ProjectRoot"
Write-Log "Build identity local=$localBuildId expected=$ExpectedBuildId; title=$ExpectedTitle"
Write-Log "Node executable discovery and production output preflight. LogDirectory=$runLogDirectory"
$nodeCommand = Get-Command node.exe -ErrorAction Stop
$nodePath = $nodeCommand.Source
$nodeVersion = (& $nodePath --version 2>&1 | Out-String).Trim()
$nextVersion = (& $nodePath $nextCli --version 2>&1 | Out-String).Trim()
Write-Log "Node=$nodePath $nodeVersion; Next=$nextVersion; entry=$nextCli"
$localManifestHash = (Get-FileHash -LiteralPath $manifestPath -Algorithm SHA256).Hash
Write-Log "Build manifest exists and hashes locally: $manifestPath SHA256=$localManifestHash"

$attempt = 0
$maxAttempts = 2
$verified = $false
$serverProcess = $null
$selectedPort = 0
$serverUrl = $null

while ($attempt -lt $maxAttempts -and -not $verified) {
    $attempt++
    $selectedPort = Get-FreeLoopbackPort
    $stdoutPath = Join-Path $runLogDirectory ("next-{0}-{1}.stdout.log" -f $selectedPort, $attempt)
    $stderrPath = Join-Path $runLogDirectory ("next-{0}-{1}.stderr.log" -f $selectedPort, $attempt)
    $argumentLine = '"{0}" start --hostname 127.0.0.1 --port {1}' -f $nextCli, $selectedPort
    Write-Log "Attempt=$attempt Port=$selectedPort Start-Process executable=$nodePath arguments=$argumentLine workingDirectory=$ProjectRoot"
    $serverProcess = Start-Process -FilePath $nodePath -ArgumentList $argumentLine -WorkingDirectory $ProjectRoot -WindowStyle Hidden -RedirectStandardOutput $stdoutPath -RedirectStandardError $stderrPath -PassThru
    $started = Get-ProcessStartIdentity -Id $serverProcess.Id
    if ($null -eq $started -or $started.Name -ine 'node') { throw "Start-Process PID $($serverProcess.Id) did not resolve to a live Node process." }
    $startTicks = [long]$started.StartTime
    $startTimeIso = (Get-Date).ToUniversalTime().ToString('o')
    Write-Log "Started PID=$($serverProcess.Id) ProcessStartTicks=$startTicks CapturedAtUtc=$startTimeIso Stdout=$stdoutPath Stderr=$stderrPath"
    Write-State @{ event = 'process-start'; attempt = $attempt; port = $selectedPort; pid = $serverProcess.Id; processStartTicks = $startTicks; capturedAtUtc = $startTimeIso; stdout = $stdoutPath; stderr = $stderrPath; arguments = $argumentLine; workingDirectory = $ProjectRoot }

    $deadline = (Get-Date).AddSeconds($StartupTimeoutSeconds)
    $collision = $false
    $listeners = @()
    $httpCheck = $null
    while ((Get-Date) -lt $deadline) {
        Start-Sleep -Milliseconds 500
        $identity = Get-ProcessStartIdentity -Id $serverProcess.Id
        if ($null -eq $identity) {
            $serverProcess.Refresh()
            $exitCode = $null
            try { $exitCode = $serverProcess.ExitCode } catch { }
            $outTail = Get-TailText -Path $stdoutPath
            $errTail = Get-TailText -Path $stderrPath
            Write-Log "Process exited during startup. PID=$($serverProcess.Id) ExitCode=$exitCode stdoutTail=$outTail stderrTail=$errTail"
            Write-State @{ event = 'process-exit'; attempt = $attempt; port = $selectedPort; pid = $serverProcess.Id; exitCode = $exitCode; stdoutTail = $outTail; stderrTail = $errTail }
            $collision = (($outTail + ' ' + $errTail) -match '(?i)EADDRINUSE|address already in use|only one usage of each socket address')
            break
        }
        $listeners = @(Get-PortListenerRows -Port $selectedPort)
        if ($listeners.Count -gt 0) {
            foreach ($row in $listeners) { Write-Log "Listener observed: $($row.Raw)" }
            $ownedListener = @($listeners | Where-Object { $_.PID -eq $serverProcess.Id -and $_.LocalAddress -in @('127.0.0.1','0.0.0.0','::1','::') })
            if ($ownedListener.Count -gt 0) {
                $tcpOk = $false
                $tcp = New-Object System.Net.Sockets.TcpClient
                try { $tcp.Connect('127.0.0.1', $selectedPort); $tcpOk = $tcp.Connected } catch { } finally { $tcp.Close() }
                $serverUrl = 'http://127.0.0.1:{0}' -f $selectedPort
                $httpCheck = Test-ExpectedBuildHttp -Url $serverUrl -BuildId $ExpectedBuildId -Title $ExpectedTitle -LocalManifestPath $manifestPath
                Write-Log "Readiness: TCP=$tcpOk HTTP=$($httpCheck.HomepageStatus) Title=$($httpCheck.Title) HtmlBuild=$($httpCheck.BuildIdInHtml) OldBuildAbsent=$($httpCheck.PreviousBuildIdAbsent) ManifestHTTP=$($httpCheck.ManifestStatus) ManifestHash=$($httpCheck.ManifestHashMatches) Error=$($httpCheck.Error)"
                Write-State @{ event = 'readiness'; attempt = $attempt; port = $selectedPort; pid = $serverProcess.Id; tcp = $tcpOk; http = $httpCheck }
                if ($tcpOk -and $httpCheck.HomepageStatus -eq 200 -and $httpCheck.Title -and $httpCheck.BuildIdInHtml -and $httpCheck.PreviousBuildIdAbsent -and $httpCheck.ManifestStatus -eq 200 -and $httpCheck.ManifestHashMatches) {
                    $verified = $true
                    break
                }
            } elseif (@($listeners | Where-Object { $_.LocalAddress -in @('127.0.0.1','0.0.0.0','::1','::') }).Count -gt 0) {
                Write-Log "Port collision: a listener exists but is not launched PID $($serverProcess.Id); leaving it untouched."
                $collision = $true
                break
            }
        }
    }

    if ($verified) { break }
    $identityAtFailure = Get-ProcessStartIdentity -Id $serverProcess.Id
    $outTail = Get-TailText -Path $stdoutPath -Lines 60
    $errTail = Get-TailText -Path $stderrPath -Lines 60
    $finalListeners = @(Get-PortListenerRows -Port $selectedPort)
    $exitState = 'running'
    if ($null -eq $identityAtFailure) { $exitState = 'exited' }
    Write-Log "Attempt failure diagnosis: state=$exitState collision=$collision port=$selectedPort PID=$($serverProcess.Id) stdoutTail=$outTail stderrTail=$errTail listeners=$($finalListeners.Raw -join ' | ')"
    Write-State @{ event = 'attempt-failure'; attempt = $attempt; port = $selectedPort; pid = $serverProcess.Id; processState = $exitState; verifiedCollision = $collision; stdoutTail = $outTail; stderrTail = $errTail; listeners = $finalListeners }
    if ($null -ne $identityAtFailure) { Stop-OwnedProcess -Id $serverProcess.Id -StartTicks $startTicks }
    if (-not $collision) {
        throw "Next.js did not become verifiably ready. See persistent logs: $runLogDirectory. Process state=$exitState; stdout=$outTail; stderr=$errTail"
    }
}

if (-not $verified) { throw "Verified bind collision retry limit exhausted. See persistent logs: $runLogDirectory" }

Write-Log "Verified production server URL=$serverUrl Port=$selectedPort PID=$($serverProcess.Id) BuildId=$ExpectedBuildId Title=$ExpectedTitle listenerPid=$($listeners[0].PID)"
Write-State @{ event = 'verified'; url = $serverUrl; port = $selectedPort; pid = $serverProcess.Id; buildId = $ExpectedBuildId; title = $ExpectedTitle; listenerRows = $listeners; http = $httpCheck; processStartTicks = $startTicks }

$edgeCandidates = @(
    (Join-Path ${env:ProgramFiles(x86)} 'Microsoft\Edge\Application\msedge.exe'),
    (Join-Path $env:ProgramFiles 'Microsoft\Edge\Application\msedge.exe'),
    (Join-Path $env:LOCALAPPDATA 'Microsoft\Edge\Application\msedge.exe')
)
$edgePath = $edgeCandidates | Where-Object { $_ -and (Test-Path -LiteralPath $_ -PathType Leaf) } | Select-Object -First 1
if (-not $edgePath) { throw "Server verified at $serverUrl (PID $($serverProcess.Id)), but Edge executable was not found. Logs: $runLogDirectory" }
Start-Process -FilePath $edgePath -ArgumentList $serverUrl
Write-Log "Launched normal Microsoft Edge executable=$edgePath URL=$serverUrl after all runtime/build checks passed. Visual acceptance remains a separate manual task."
Write-Host "VERIFIED_URL=$serverUrl"
Write-Host "PORT=$selectedPort"
Write-Host "NODE_PID=$($serverProcess.Id)"
Write-Host "BUILD_ID=$ExpectedBuildId"
Write-Host "LOG_DIRECTORY=$runLogDirectory"
Write-Host 'EDGE_LAUNCHED=1; VISUAL_ACCEPTANCE=NOT_CLAIMED'
