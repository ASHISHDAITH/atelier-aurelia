[CmdletBinding()]
param(
    [ValidateRange(1, 100)]
    [int]$PerQuery = 50
)

$ErrorActionPreference = 'Stop'
$terms = @('diamond', 'emerald', 'ruby', 'sapphire', 'pearl', 'silver', 'gold', 'platinum', 'necklace', 'earring', 'ring')
$candidates = @{}

foreach ($term in $terms) {
    $encoded = [Uri]::EscapeDataString($term)
    $uri = "https://openaccess-api.clevelandart.org/api/artworks/?q=$encoded&cc0&has_image=1&type=Jewelry&limit=$PerQuery"
    $response = Invoke-RestMethod -Uri $uri -Method Get -TimeoutSec 40

    foreach ($record in $response.data) {
        if ($record.share_license_status -ne 'CC0' -or -not $record.images.print.url) { continue }
        $id = [string]$record.id
        if (-not $candidates.ContainsKey($id)) {
            $candidates[$id] = [ordered]@{
                id = $record.id
                accessionNumber = $record.accession_number
                title = $record.title
                creationDate = $record.creation_date
                culture = @($record.culture)
                technique = $record.technique
                type = $record.type
                description = $record.description
                tombstone = $record.tombstone
                shareLicenseStatus = $record.share_license_status
                sourceUrl = $record.url
                imageUrl = $record.images.print.url
                width = [int]$record.images.print.width
                height = [int]$record.images.print.height
                filesize = [int64]$record.images.print.filesize
                searchTerms = @()
            }
        }
        if ($candidates[$id].searchTerms -notcontains $term) { $candidates[$id].searchTerms += $term }
    }
    Write-Host "$term : API total $($response.info.total); eligible returned $(@($response.data | Where-Object { $_.share_license_status -eq 'CC0' -and $_.images.print.url }).Count)"
}

$outputPath = Join-Path (Get-Location) 'docs\media-handoff\cma-open-access-candidates.json'
$manifest = [ordered]@{
    source = 'Cleveland Museum of Art Open Access API'
    api = 'https://openaccess-api.clevelandart.org/api/artworks/'
    licensePolicy = 'https://www.clevelandart.org/open-access'
    fetchedAt = (Get-Date).ToUniversalTime().ToString('yyyy-MM-ddTHH:mm:ssZ')
    perQueryLimit = $PerQuery
    queryTerms = $terms
    candidates = @($candidates.Values | Sort-Object id)
}
$manifest | ConvertTo-Json -Depth 8 | Set-Content -LiteralPath $outputPath -Encoding utf8
Write-Host "Unique CC0 jewellery candidates with print images: $($candidates.Count)"
Write-Host "Metadata archive: $outputPath"
