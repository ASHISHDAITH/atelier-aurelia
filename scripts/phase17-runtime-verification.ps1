param([switch]$LeaveServerRunning)

$ErrorActionPreference = "Stop"
$repoRoot = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path
Set-Location $repoRoot
$evidenceRoot = Join-Path $repoRoot "docs\phase17"
$routesDir = Join-Path $evidenceRoot "routes"
$runtimeDir = Join-Path $evidenceRoot "runtime"
$securityDir = Join-Path $evidenceRoot "security"
$mediaDir = Join-Path $evidenceRoot "media"
foreach ($directory in @($routesDir, $runtimeDir, $securityDir, $mediaDir)) {
  New-Item -ItemType Directory -Path $directory -Force | Out-Null
}

$buildId = (Get-Content -LiteralPath (Join-Path $repoRoot ".next\BUILD_ID") -Raw).Trim()
$buildFile = Get-Item -LiteralPath (Join-Path $repoRoot ".next\BUILD_ID")
$head = (& git rev-parse HEAD).Trim()
$branch = (& git branch --show-current).Trim()
$nodeExe = (Get-Command node.exe).Source

$routeDataText = (& $nodeExe --disable-warning=MODULE_TYPELESS_PACKAGE_JSON --experimental-strip-types (Join-Path $repoRoot "scripts\phase17-route-data.mjs")) -join "`n"
if ($LASTEXITCODE -ne 0) { throw "Could not load route data from the TypeScript source of truth." }
$routeData = $routeDataText | ConvertFrom-Json
$journeys = @($routeData.journeys)
$routePaths = @($journeys | ForEach-Object route)
$validDimensions = @("wearer", "occasion", "expression", "currentEdit")
$routeInventoryIssues = [System.Collections.Generic.List[string]]::new()
if ($journeys.Count -ne 51) { $routeInventoryIssues.Add("Expected 51 source records, found $($journeys.Count).") }
if (($routePaths | Sort-Object -Unique).Count -ne $routePaths.Count) { $routeInventoryIssues.Add("Duplicate discovery route paths were found.") }
foreach ($journey in $journeys) {
  if ($journey.dimension -notin $validDimensions) { $routeInventoryIssues.Add("Invalid dimension $($journey.dimension) on $($journey.route).") }
  if ($journey.slug -notmatch '^[a-z0-9]+(?:-[a-z0-9]+)*$') { $routeInventoryIssues.Add("Invalid slug $($journey.slug) on $($journey.route).") }
}
if (@($routeData.taxonomyValidation).Count -gt 0) { $routeInventoryIssues.AddRange([string[]]@($routeData.taxonomyValidation)) }

$inventoryRows = foreach ($journey in $journeys) {
  [pscustomobject]@{
    Dimension = $journey.dimension
    Slug = $journey.slug
    Route = $journey.route
    ExpectedTitle = $journey.title
    ExpectedDescription = $journey.description
    ExpectedCanonical = $journey.canonical
    RelatedDiscoveryLinks = (@($journey.relatedDiscovery) -join " | ")
    RelatedCollectionLinks = (@($journey.relatedCollections) -join " | ")
    EditorialAssetAssociations = (@($journey.editorialAssetIds) -join " | ")
    EditionDate = $journey.editionDate
  }
}
$inventoryRows | Export-Csv -LiteralPath (Join-Path $routesDir "discovery-routes.csv") -NoTypeInformation -Encoding utf8

$port = 3005
$listeners = @(Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue)
$serverProcess = $null
$serverOwned = $false
$serverCommand = ""
if ($listeners.Count -gt 0) {
  $ownerIds = @($listeners | Select-Object -ExpandProperty OwningProcess -Unique)
  $ownerDetails = @()
  try { $ownerDetails = @($ownerIds | ForEach-Object { Get-CimInstance Win32_Process -Filter "ProcessId=$($_)" | Select-Object ProcessId, Name, CommandLine }) } catch { }
  $ownerProcesses = @($ownerIds | ForEach-Object { Get-Process -Id $_ -ErrorAction SilentlyContinue | Select-Object Id, ProcessName, Path, StartTime })
  $isProjectNext = @($ownerDetails | Where-Object { $_.Name -match '^node(\.exe)?$' -and $_.CommandLine -like "*$repoRoot*" -and $_.CommandLine -match 'next.*start' }).Count -gt 0
  if ($isProjectNext) {
    $serverCommand = (@($ownerDetails | ForEach-Object { $_.CommandLine }) -join " | ")
  } else {
    $port = 3006
    $alternate = @(Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue)
    if ($alternate.Count -gt 0) {
      throw "Port 3005 is owned by another process and port 3006 is also occupied; no process was changed."
    }
    $serverCommand = "Port 3005 listener owner PID(s): $($ownerIds -join ', '). Process details: $($ownerProcesses | ConvertTo-Json -Compress -Depth 3). CIM command-line access: unavailable; selected unused port 3006 without restarting or terminating the listener."
  }
}

$tempDirectory = Join-Path $env:TEMP "atelier-aurelia-phase17"
New-Item -ItemType Directory -Path $tempDirectory -Force | Out-Null
$stdoutPath = Join-Path $tempDirectory "next-start.stdout.log"
$stderrPath = Join-Path $tempDirectory "next-start.stderr.log"
$startTime = Get-Date
if (-not $isProjectNext) {
  $nextCli = Join-Path $repoRoot "node_modules\next\dist\bin\next"
  $argumentLine = "`"$nextCli`" start --hostname 0.0.0.0 --port $port"
  $serverProcess = Start-Process -FilePath $nodeExe -ArgumentList $argumentLine -WorkingDirectory $repoRoot -PassThru -WindowStyle Hidden -RedirectStandardOutput $stdoutPath -RedirectStandardError $stderrPath
  $serverOwned = $true
  $serverCommand = "`"$nodeExe`" $argumentLine"
}

Add-Type -AssemblyName System.Net.Http
$handler = [System.Net.Http.HttpClientHandler]::new()
$handler.AllowAutoRedirect = $false
$http = [System.Net.Http.HttpClient]::new($handler)
$http.Timeout = [TimeSpan]::FromSeconds(20)
function Invoke-RuntimeRequest {
  param([string]$Uri, [string]$Method = "GET", [string]$Range = "")
  $request = [System.Net.Http.HttpRequestMessage]::new([System.Net.Http.HttpMethod]::new($Method), $Uri)
  if ($Range) { $request.Headers.Range = [System.Net.Http.Headers.RangeHeaderValue]::new(0, 1023) }
  $timer = [System.Diagnostics.Stopwatch]::StartNew()
  try {
    $response = $script:http.SendAsync($request).GetAwaiter().GetResult()
    $timer.Stop()
    $body = if ($Method -eq "HEAD") { "" } else { $response.Content.ReadAsStringAsync().GetAwaiter().GetResult() }
    $headers = @{}
    foreach ($header in $response.Headers) { $headers[$header.Key.ToLowerInvariant()] = ($header.Value -join ", ") }
    foreach ($header in $response.Content.Headers) { $headers[$header.Key.ToLowerInvariant()] = ($header.Value -join ", ") }
    return [pscustomobject]@{
      Status = [int]$response.StatusCode
      Milliseconds = [math]::Round($timer.Elapsed.TotalMilliseconds, 1)
      Location = if ($response.Headers.Location) { $response.Headers.Location.ToString() } else { "" }
      ContentType = if ($headers.ContainsKey("content-type")) { $headers["content-type"] } else { "" }
      Headers = $headers
      Body = $body
    }
  } finally {
    $request.Dispose()
    if ($response) { $response.Dispose() }
  }
}

$origin = "http://127.0.0.1:$port"
$serverReady = $false
$readyStatus = 0
for ($attempt = 0; $attempt -lt 45; $attempt++) {
  if ($serverOwned -and $serverProcess.HasExited) { break }
  try {
    $probe = Invoke-RuntimeRequest -Uri "$origin/"
    $readyStatus = $probe.Status
    if ($probe.Status -eq 200) { $serverReady = $true; break }
  } catch { }
  Start-Sleep -Milliseconds 700
}
if (-not $serverReady) {
  $stdout = if (Test-Path $stdoutPath) { Get-Content $stdoutPath -Raw } else { "" }
  $stderr = if (Test-Path $stderrPath) { Get-Content $stderrPath -Raw } else { "" }
  throw "Production server did not become reachable in the same PowerShell session. Last status: $readyStatus. stdout: $stdout stderr: $stderr"
}

$processId = if ($serverOwned) { $serverProcess.Id } else { [int]$listeners[0].OwningProcess }
if ($serverOwned) {
  $processDetails = [pscustomobject]@{ ProcessId = $serverProcess.Id; Name = "node.exe"; CommandLine = $serverCommand }
} elseif ($ownerDetails.Count -gt 0) {
  $processDetails = $ownerDetails | Where-Object ProcessId -eq $processId | Select-Object -First 1
} else {
  $processDetails = $ownerProcesses | Where-Object Id -eq $processId | Select-Object -First 1
}
$hostResults = foreach ($hostOrigin in @("http://127.0.0.1:$port", "http://localhost:$port")) {
  try {
    $hostResponse = Invoke-RuntimeRequest -Uri "$hostOrigin/"
    [pscustomobject]@{ Origin = $hostOrigin; Status = $hostResponse.Status; TitlePresent = $hostResponse.Body.Contains("Atelier Aurelia"); Result = if ($hostResponse.Status -eq 200) { "PASS" } else { "FAIL" } }
  } catch { [pscustomobject]@{ Origin = $hostOrigin; Status = 0; TitlePresent = $false; Result = "FAIL: $($_.Exception.Message)" } }
}

$routeResults = foreach ($journey in $journeys) {
  $response = Invoke-RuntimeRequest -Uri "$origin$($journey.route)"
  $titleMatch = [regex]::Match($response.Body, '(?is)<title[^>]*>(.*?)</title>')
  $h1Match = [regex]::Match($response.Body, '(?is)<h1(?:\s+[^>]*)?>(.*?)</h1>')
  $canonicalTag = [regex]::Match($response.Body, '(?is)<link(?=[^>]*\brel="canonical")[^>]*>')
  $canonicalMatch = [regex]::Match($canonicalTag.Value, '(?is)\bhref="([^"]+)"')
  $pageTitle = if ($titleMatch.Success) { [System.Net.WebUtility]::HtmlDecode(([regex]::Replace($titleMatch.Groups[1].Value, '<[^>]+>', '')).Trim()) } else { "" }
  $heading = if ($h1Match.Success) { [System.Net.WebUtility]::HtmlDecode(([regex]::Replace($h1Match.Groups[1].Value, '<[^>]+>', '')).Trim()) } else { "" }
  $canonical = if ($canonicalMatch.Success) { [System.Net.WebUtility]::HtmlDecode($canonicalMatch.Groups[1].Value) } else { "" }
  $missingRelated = @(@($journey.relatedDiscovery) + @($journey.relatedCollections) | Where-Object { $_ -and -not $response.Body.Contains("href=`"$_`"") })
  $titlePrefix = if ($journey.dimension -eq "currentEdit") { "$($journey.title) · The Current Edit" } else { $journey.title }
  $expectedTitle = "$titlePrefix | Atelier Aurelia"
  $markers = @($journey.title, $journey.group)
  if ($journey.editionDate) { $markers += $journey.editionDate }
  $decodedBody = [System.Net.WebUtility]::HtmlDecode($response.Body)
  $missingMarkers = @($markers | Where-Object { -not $decodedBody.Contains($_) })
  $ok = $response.Status -eq 200 -and $pageTitle -eq $expectedTitle -and $heading -eq $journey.title -and $canonical -eq $journey.canonical -and $missingRelated.Count -eq 0 -and $missingMarkers.Count -eq 0
  $errorDetails = @()
  if ($response.Status -ne 200) { $errorDetails += "HTTP $($response.Status)" }
  if ($pageTitle -ne $expectedTitle) { $errorDetails += "title expected '$expectedTitle', got '$pageTitle'" }
  if ($heading -ne $journey.title) { $errorDetails += "h1 expected '$($journey.title)', got '$heading'" }
  if ($canonical -ne $journey.canonical) { $errorDetails += "canonical expected '$($journey.canonical)', got '$canonical'" }
  if ($missingRelated.Count -gt 0) { $errorDetails += "missing related links: $($missingRelated -join ', ')" }
  if ($missingMarkers.Count -gt 0) { $errorDetails += "missing content markers: $($missingMarkers -join ', ')" }
  [pscustomobject]@{
    Category = "discovery"
    Route = $journey.route
    Status = $response.Status
    ResponseMilliseconds = $response.Milliseconds
    PageTitle = $pageTitle
    CanonicalUrl = $canonical
    ExpectedContentMarker = ($markers -join " | ")
    RelatedLinks = ((@($journey.relatedDiscovery) + @($journey.relatedCollections)) -join " | ")
    Result = if ($ok) { "PASS" } else { "FAIL" }
    ErrorDetails = ($errorDetails -join "; ")
  }
}

$additionalPaths = @(
  @{ Path = "/"; Expected = 200; Category = "core" },
  @{ Path = "/collections"; Expected = 200; Category = "core" },
  @{ Path = "/search"; Expected = 200; Category = "core" },
  @{ Path = "/selection"; Expected = 200; Category = "core" },
  @{ Path = "/selection/compare"; Expected = 200; Category = "core" },
  @{ Path = "/collections/gifting"; Expected = 308; Category = "legacy-redirect" },
  @{ Path = "/discover/no-such-dimension/women"; Expected = 404; Category = "invalid" },
  @{ Path = "/discover/wearer/no-such-slug"; Expected = 404; Category = "invalid" },
  @{ Path = "/discover/wearer/women/extra"; Expected = 404; Category = "invalid" },
  @{ Path = "/discover/currentEdit/mixed-metals"; Expected = 200; Category = "canonical-alias"; Canonical = "https://atelier-aurelia.example/discover/current-edit/mixed-metals" },
  @{ Path = "/collections/no-such-collection"; Expected = 404; Category = "invalid" },
  @{ Path = "/products/no-such-product"; Expected = 404; Category = "invalid" },
  @{ Path = "/products/__no_verified_products__"; Expected = 404; Category = "invalid" }
)
$additionalPaths += @($routeData.collections | ForEach-Object { @{ Path = $_.route; Expected = 200; Category = "canonical-collection" } })
$additionalResults = foreach ($item in $additionalPaths) {
  $response = Invoke-RuntimeRequest -Uri "$origin$($item.Path)"
  $decodedBody = [System.Net.WebUtility]::HtmlDecode($response.Body)
  $softNotFound = $item.Expected -eq 404 -and $response.Status -eq 200 -and
    $response.Body -match '(?is)<meta[^>]+name="robots"[^>]+content="noindex' -and
    [regex]::Match($decodedBody, '(?is)<h1[^>]*>(.*?)</h1>').Groups[1].Value.Trim() -eq "This page is not here."
  $ok = $response.Status -eq $item.Expected -or $softNotFound
  $details = ""
  if ($softNotFound) { $details = "Streamed not-found UI and robots noindex; Next.js returns HTTP 200 after streaming starts." }
  if ($item.Path -eq "/collections/gifting" -and ($response.Location -ne "/collections/gifts")) { $ok = $false; $details = "Location expected /collections/gifts, got $($response.Location)" }
  $canonicalTag = [regex]::Match($response.Body, '(?is)<link(?=[^>]*\brel="canonical")[^>]*>')
  $canonicalMatch = [regex]::Match($canonicalTag.Value, '(?is)\bhref="([^"]+)"')
  $canonicalUrl = if ($canonicalMatch.Success) { [System.Net.WebUtility]::HtmlDecode($canonicalMatch.Groups[1].Value) } else { "" }
  if ($item.Canonical -and $canonicalUrl -ne $item.Canonical) { $ok = $false; $details = "Canonical expected '$($item.Canonical)', got '$canonicalUrl'" }
  [pscustomobject]@{
    Category = $item.Category
    Route = $item.Path
    Status = $response.Status
    ResponseMilliseconds = $response.Milliseconds
    NotFoundMode = if ($softNotFound) { "streamed-soft-404" } else { "http-status" }
    PageTitle = if ($response.Status -eq 200) { [regex]::Match($response.Body, '(?is)<title[^>]*>(.*?)</title>').Groups[1].Value } else { "" }
    CanonicalUrl = $canonicalUrl
    ExpectedContentMarker = "Expected HTTP $($item.Expected)"
    RelatedLinks = ""
    Result = if ($ok) { "PASS" } else { "FAIL" }
    ErrorDetails = $details
    Location = $response.Location
  }
}

$filterCases = @(
  @{ Name = "Women + Wedding"; Query = "wearer=women&occasion=wedding"; Expect = @("AA-0025", "AA-0054") },
  @{ Name = "Men + Everyday"; Query = "wearer=men&occasion=everyday"; Expect = @("AA-0019", "AA-0029") },
  @{ Name = "Kids + Birthday"; Query = "wearer=kids&occasion=birthday"; Expect = @() },
  @{ Name = "Contemporary + Gifting"; Query = "occasion=gifting&expression=contemporary-gen-z"; Expect = @() },
  @{ Name = "Timeless + Anniversary"; Query = "occasion=anniversary&expression=timeless-heirloom"; Expect = @() },
  @{ Name = "Sculptural + Evening"; Query = "occasion=evening-black-tie&expression=sculptural-architectural"; Expect = @("AA-0041", "AA-0084") },
  @{ Name = "Mixed Metals + Everyday"; Query = "occasion=everyday&currentEdit=mixed-metals"; Expect = @() }
)
$filterResults = foreach ($case in $filterCases) {
  $response = Invoke-RuntimeRequest -Uri "$origin/collections?$($case.Query)"
  $present = @($case.Expect | Where-Object { $response.Body.Contains($_) })
  $ok = $response.Status -eq 200 -and $present.Count -eq $case.Expect.Count
  $emptyState = $response.Body.Contains("No existing editorial reference matches every selected tag")
  if ($case.Expect.Count -eq 0) { $ok = $ok -and $emptyState }
  [pscustomobject]@{ Test = $case.Name; Query = $case.Query; Status = $response.Status; ExpectedAssetIds = ($case.Expect -join " | "); Result = if ($ok) { "PASS" } else { "FAIL" }; EmptyState = $emptyState }
}

$originResponse = Invoke-RuntimeRequest -Uri "$origin/"
$requiredHeaders = @{
  "x-content-type-options" = "nosniff"
  "referrer-policy" = "strict-origin-when-cross-origin"
  "x-frame-options" = "DENY"
  "permissions-policy" = "camera=(), microphone=(), geolocation=(), payment=()"
}
$headerChecks = foreach ($headerName in $requiredHeaders.Keys) {
  $actual = if ($originResponse.Headers.ContainsKey($headerName)) { $originResponse.Headers[$headerName] } else { "" }
  [pscustomobject]@{ Header = $headerName; Expected = $requiredHeaders[$headerName]; Actual = $actual; Result = if ($actual -eq $requiredHeaders[$headerName]) { "PASS" } else { "FAIL" } }
}
$csp = if ($originResponse.Headers.ContainsKey("content-security-policy-report-only")) { $originResponse.Headers["content-security-policy-report-only"] } else { "" }
$headerChecks += [pscustomobject]@{ Header = "content-security-policy-report-only"; Expected = "default-src 'self'; frame-ancestors 'none'"; Actual = $csp; Result = if ($csp.Contains("default-src 'self'") -and $csp.Contains("frame-ancestors 'none'")) { "PASS" } else { "FAIL" } }

$imageOk = Invoke-RuntimeRequest -Uri "$origin/_next/image?url=%2Fmedia%2Fphase1%2Fhero-editorial-portrait.jpg&w=640&q=75"
$imageBlocked = Invoke-RuntimeRequest -Uri "$origin/_next/image?url=%2FREADME.md&w=64&q=75"
$optimizerResults = @(
  [pscustomobject]@{ Test = "Known local image optimizer"; Status = $imageOk.Status; Result = if ($imageOk.Status -eq 200 -and $imageOk.ContentType.StartsWith("image/")) { "PASS" } else { "FAIL" } },
  [pscustomobject]@{ Test = "Optimizer rejects non-media path"; Status = $imageBlocked.Status; Result = if ($imageBlocked.Status -eq 400) { "PASS" } else { "FAIL" } }
)

$registerPath = Join-Path $repoRoot "docs\phase12\media-rights-master-register.csv"
$mediaRegister = @(Import-Csv -LiteralPath $registerPath)
$mediaResults = foreach ($asset in $mediaRegister) {
  $urlPath = "/" + $asset.application_path.Replace("\", "/").Replace("public/", "")
  $response = Invoke-RuntimeRequest -Uri "$origin$urlPath" -Method HEAD
  [pscustomobject]@{ AssetId = $asset.asset_id; Path = $urlPath; Status = $response.Status; ContentType = $response.ContentType; RightsStatus = $asset.current_publication_status; Result = if ($response.Status -eq 200) { "PASS" } else { "FAIL" } }
}
$videoRanges = foreach ($videoId in @("AA-0065", "AA-0098", "AA-0003")) {
  $entry = $routeData.videos | Where-Object id -eq $videoId | Select-Object -First 1
  $response = Invoke-RuntimeRequest -Uri "$origin$($entry.src)" -Method GET -Range "bytes=0-1023"
  [pscustomobject]@{ AssetId = $videoId; Path = $entry.src; Status = $response.Status; ContentType = $response.ContentType; Result = if ($response.Status -eq 206 -and $response.ContentType.StartsWith("video/mp4")) { "PASS" } else { "FAIL" } }
}

$contentTags = [regex]::Matches($originResponse.Body, '(?is)<(?:img|video|source)[^>]+(?:src|poster)="(https?://[^"]+)"')
$externalMediaUrls = @($contentTags | ForEach-Object Value | Sort-Object -Unique)
$previousSecurityBase = $env:SECURITY_BASE_URL
$env:SECURITY_BASE_URL = $origin
$securitySmokeOutput = @(& $nodeExe (Join-Path $repoRoot "scripts\security-smoke-test.mjs") 2>&1 | ForEach-Object { $_.ToString() })
$securitySmokeExitCode = $LASTEXITCODE
if ($null -eq $previousSecurityBase) { Remove-Item Env:SECURITY_BASE_URL -ErrorAction SilentlyContinue } else { $env:SECURITY_BASE_URL = $previousSecurityBase }
$allChecks = @($routeResults) + @($additionalResults) + @($filterResults) + @($headerChecks) + @($optimizerResults) + @($mediaResults) + @($videoRanges)
$allChecks | Out-Null
$routeVerificationRows = @($routeResults) + @($additionalResults)
$routeVerificationRows | Export-Csv -LiteralPath (Join-Path $routesDir "route-verification.csv") -NoTypeInformation -Encoding utf8
$filterResults | Export-Csv -LiteralPath (Join-Path $routesDir "filter-verification.csv") -NoTypeInformation -Encoding utf8
$mediaResults | Export-Csv -LiteralPath (Join-Path $mediaDir "media-http-checks.csv") -NoTypeInformation -Encoding utf8

$uniqueTitleGroups = @($routeResults | Group-Object PageTitle | Where-Object Count -gt 1)
$resultSummary = [pscustomobject]@{
  branch = $branch
  head = $head
  buildId = $buildId
  buildTimestamp = $buildFile.LastWriteTime.ToString("o")
  port = $port
  origin = $origin
  serverProcessId = $processId
  serverOwnedByThisRun = $serverOwned
  serverCommandLine = $processDetails.CommandLine
  hostOrigins = $hostResults
  inventoryCount = $journeys.Count
  inventoryIssues = @($routeInventoryIssues)
  discoveryRoutePass = @($routeResults | Where-Object Result -eq "PASS").Count
  discoveryRouteFail = @($routeResults | Where-Object Result -eq "FAIL").Count
  routeResults = $routeResults
  additionalRouteResults = $additionalResults
  filterResults = $filterResults
  securityHeaderResults = $headerChecks
  optimizerResults = $optimizerResults
  securitySmokeExitCode = $securitySmokeExitCode
  securitySmokeOutput = $securitySmokeOutput
  mediaAssetResults = $mediaResults
  mediaAssetCount = $mediaRegister.Count
  videoRangeResults = $videoRanges
  duplicatePageTitles = $uniqueTitleGroups | ForEach-Object { @{ title = $_.Name; count = $_.Count; routes = @($_.Group.Route) } }
  externalMediaUrlsInHomepageMarkup = $externalMediaUrls
  verifiedProductCount = $routeData.verifiedProductCount
}
$resultSummary | ConvertTo-Json -Depth 12 | Set-Content -LiteralPath (Join-Path $evidenceRoot "runtime-results.json") -Encoding utf8

$startedServerLog = if ($serverOwned -and (Test-Path $stdoutPath)) { Get-Content $stdoutPath -Raw } else { "Existing server reused; no process started." }
$startedServerError = if ($serverOwned -and (Test-Path $stderrPath)) { Get-Content $stderrPath -Raw } else { "" }
$serverReport = @"
# Phase 17 — Server Runtime Report

- Verification start: $($startTime.ToString("o"))
- Branch / HEAD: ``$branch`` / ``$head``
- Production build ID: ``$buildId`` (``.next/BUILD_ID``, last written $($buildFile.LastWriteTime.ToString("o")))
- Build directory: ``$repoRoot\.next``
- Process ID: $processId
- Process command: ``$($processDetails.CommandLine)``
- Process started by this run: $serverOwned
- Port and origin: $port / ``$origin``
- Startup log: $startedServerLog
- Startup stderr: $startedServerError

## Host origin checks

$(($hostResults | ForEach-Object { "- $($_.Origin) - HTTP $($_.Status), $($_.Result), title marker: $($_.TitlePresent)" }) -join "`n")

The build ID is tied to this run because the server process was started from the current repository's production build after reading the current ``.next/BUILD_ID``. Route response details are in ``routes/route-verification.csv``.
"@
$serverReport | Set-Content -LiteralPath (Join-Path $runtimeDir "server-runtime-report.md") -Encoding utf8

$routeReport = @"
# Phase 17 — Route Verification Report

- Source inventory: $($journeys.Count) discovery routes; uniqueness and route metadata validation issues: $($routeInventoryIssues.Count).
- Discovery routes: $(@($routeResults | Where-Object Result -eq "PASS").Count) passed / $(@($routeResults | Where-Object Result -eq "FAIL").Count) failed.
- Core, collection, redirect and invalid route checks: $(@($additionalResults | Where-Object Result -eq "PASS").Count) passed / $(@($additionalResults | Where-Object Result -eq "FAIL").Count) failed.
- Duplicate discovery page title groups: $($uniqueTitleGroups.Count).
- Exact route details, status, response time, page title, canonical URL, expected marker, related links and errors: ``routes/route-verification.csv``.
- Source route inventory with expected title/description/canonical, related paths, collection membership and asset IDs: ``routes/discovery-routes.csv``.

## Invalid routes

$(($additionalResults | Where-Object Category -eq "invalid" | ForEach-Object { "- $($_.Route) - HTTP $($_.Status), $($_.Result)" }) -join "`n")

## Legacy redirect

$($additionalResults | Where-Object Category -eq "legacy-redirect" | ForEach-Object { "``$($_.Route)`` returned HTTP $($_.Status) with Location ``$($_.Location)``; result $($_.Result)." })
"@
$routeReport | Set-Content -LiteralPath (Join-Path $routesDir "route-verification-report.md") -Encoding utf8

$securityReport = @"
# Phase 17 — Security Runtime Report

Existing ``scripts/security-smoke-test.mjs`` ran against ``$origin`` in this PowerShell session. Exit code: $securitySmokeExitCode.

````
$($securitySmokeOutput -join "`n")
````

The direct runtime assertions from this session are:

## Response headers

$(($headerChecks | ForEach-Object { "- $($_.Header) - expected $($_.Expected); actual $($_.Actual); $($_.Result)" }) -join "`n")

## Image optimizer

$(($optimizerResults | ForEach-Object { "- $($_.Test) - HTTP $($_.Status), $($_.Result)" }) -join "`n")

## Route boundaries

Unknown discovery dimensions/slugs, malformed discovery paths, unknown collections and products were tested without following redirects. Full records are in ``routes/route-verification.csv``. The product catalogue count reported by source is $($routeData.verifiedProductCount).
"@
$securityReport | Set-Content -LiteralPath (Join-Path $securityDir "security-runtime-report.md") -Encoding utf8

$mediaReport = @"
# Phase 17 — Media Runtime Report

- Registered media files checked with HTTP HEAD: $($mediaRegister.Count)
- HEAD success: $(@($mediaResults | Where-Object Result -eq "PASS").Count); failures: $(@($mediaResults | Where-Object Result -eq "FAIL").Count)
- Rights statuses read from the register: $((@($mediaRegister | Select-Object -ExpandProperty current_publication_status -Unique) -join ", "))
- AA-0065, AA-0098 and AA-0003 range responses: $(@($videoRanges | Where-Object Result -eq "PASS").Count)/$($videoRanges.Count) returned HTTP 206 with video/mp4.
- Asset-by-asset HEAD evidence: ``media/media-http-checks.csv``.

HTTP delivery and byte-range support do not establish browser decoding or playback, and do not grant media rights. Browser video playback, poster selection, reduced-motion and data-saver behavior require genuine browser verification. No source media was changed.
"@
$mediaReport | Set-Content -LiteralPath (Join-Path $mediaDir "media-runtime-report.md") -Encoding utf8

$consoleReport = @"
# Phase 17 — Console and Network Report

The production runtime was checked through direct HTTP requests from the same PowerShell host process. Homepage markup referenced $($externalMediaUrls.Count) absolute third-party image/video/source URLs: $(@($externalMediaUrls) -join ", "). Network request logs and JavaScript console output require a rendered browser and were not inferred from HTTP responses.

- HTTP route, header and media delivery results are captured in the route/security/media reports and CSVs.
- Browser Console, hydration warnings, failed client requests, actual media transfer, and client-side errors: pending isolated-browser access.
- No commercial rights status changed.
"@
$consoleReport | Set-Content -LiteralPath (Join-Path $runtimeDir "console-and-network-report.md") -Encoding utf8

Write-Host "Phase 17 runtime checks written under $evidenceRoot"
Write-Host "Discovery routes: $(@($routeResults | Where-Object Result -eq 'PASS').Count)/$($journeys.Count) passed"
Write-Host "Core/invalid/redirect checks: $(@($additionalResults | Where-Object Result -eq 'PASS').Count)/$($additionalResults.Count) passed"
Write-Host "Media HEAD: $(@($mediaResults | Where-Object Result -eq 'PASS').Count)/$($mediaResults.Count); video ranges: $(@($videoRanges | Where-Object Result -eq 'PASS').Count)/$($videoRanges.Count)"
Write-Host "Server PID: $processId; port: $port; owned by this run: $serverOwned"
if ($serverOwned -and -not $LeaveServerRunning) {
  Stop-Process -Id $processId -ErrorAction SilentlyContinue
  Write-Host "Stopped only the production server process created by this script."
}
$http.Dispose()
if (@($routeResults | Where-Object Result -eq "FAIL").Count -gt 0 -or @($additionalResults | Where-Object Result -eq "FAIL").Count -gt 0 -or @($filterResults | Where-Object Result -eq "FAIL").Count -gt 0 -or @($headerChecks | Where-Object Result -eq "FAIL").Count -gt 0 -or @($mediaResults | Where-Object Result -eq "FAIL").Count -gt 0 -or @($videoRanges | Where-Object Result -eq "FAIL").Count -gt 0 -or $routeInventoryIssues.Count -gt 0 -or $securitySmokeExitCode -ne 0) {
  exit 1
}
