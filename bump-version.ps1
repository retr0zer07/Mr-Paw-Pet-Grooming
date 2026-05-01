param(
    [string]$Version = (Get-Date -Format "yyyyMMddHHmmss")
)

function Update-UrlVersion {
    param(
        [string]$Url,
        [string]$Version
    )

    if ([string]::IsNullOrWhiteSpace($Url)) {
        return $Url
    }

    $trimmed = $Url.Trim()

    if ($trimmed.StartsWith("#")) {
        return $Url
    }

    if ($trimmed -match "^(?i)(?:[a-z][a-z0-9+\-.]*:|//)") {
        return $Url
    }

    $fragment = ""
    $main = $trimmed
    $hashIndex = $main.IndexOf("#")
    if ($hashIndex -ge 0) {
        $fragment = $main.Substring($hashIndex)
        $main = $main.Substring(0, $hashIndex)
    }

    $base = $main
    $query = ""
    $queryIndex = $main.IndexOf("?")
    if ($queryIndex -ge 0) {
        $base = $main.Substring(0, $queryIndex)
        $query = $main.Substring($queryIndex + 1)
    }

    if ([string]::IsNullOrWhiteSpace($base)) {
        return $Url
    }

    $extension = [System.IO.Path]::GetExtension($base)
    if ([string]::IsNullOrWhiteSpace($extension)) {
        return $Url
    }

    if ($extension -in ".html", ".htm") {
        return $Url
    }

    $pairs = @()
    if (-not [string]::IsNullOrWhiteSpace($query)) {
        foreach ($pair in ($query -split "&")) {
            if ([string]::IsNullOrWhiteSpace($pair)) {
                continue
            }

            if ($pair -notmatch "^(?i)v=") {
                $pairs += $pair
            }
        }
    }

    $pairs += "v=$Version"
    $newQuery = [string]::Join("&", $pairs)
    return "$base`?$newQuery$fragment"
}

function Update-HtmlContent {
    param(
        [string]$Content,
        [string]$Version
    )

    $attributePattern = '(?i)(?<prefix>\b(?:src|href|poster)\s*=\s*)(?<quote>["''])(?<url>[^"'']+)\k<quote>'
    $updated = [regex]::Replace(
        $Content,
        $attributePattern,
        {
            param($match)

            $newUrl = Update-UrlVersion -Url $match.Groups["url"].Value -Version $Version
            return "{0}{1}{2}{1}" -f $match.Groups["prefix"].Value, $match.Groups["quote"].Value, $newUrl
        }
    )

    $srcsetPattern = '(?i)(?<prefix>\bsrcset\s*=\s*)(?<quote>["''])(?<value>[^"'']+)\k<quote>'
    return [regex]::Replace(
        $updated,
        $srcsetPattern,
        {
            param($match)

            $srcsetValue = $match.Groups["value"].Value
            $entries = @()

            foreach ($entry in ($srcsetValue -split "\s*,\s*")) {
                if ([string]::IsNullOrWhiteSpace($entry)) {
                    continue
                }

                $tokens = $entry.Trim() -split "\s+"
                $tokens[0] = Update-UrlVersion -Url $tokens[0] -Version $Version
                $entries += ($tokens -join " ")
            }

            $newValue = [string]::Join(", ", $entries)
            return "{0}{1}{2}{1}" -f $match.Groups["prefix"].Value, $match.Groups["quote"].Value, $newValue
        }
    )
}

function Update-CssContent {
    param(
        [string]$Content,
        [string]$Version
    )

    $urlPattern = '(?i)url\(\s*(?<quote>["'']?)(?<url>[^)"'']+)(?<quote2>["'']?)\s*\)'
    return [regex]::Replace(
        $Content,
        $urlPattern,
        {
            param($match)

            $quote = $match.Groups["quote"].Value
            $quote2 = $match.Groups["quote2"].Value
            $newUrl = Update-UrlVersion -Url $match.Groups["url"].Value -Version $Version

            return "url($quote$newUrl$quote2)"
        }
    )
}

function Update-JsContent {
    param(
        [string]$Content,
        [string]$Version
    )

    $versionPattern = '(?i)(?<prefix>\bAPP_ASSET_VERSION\s*=\s*["''])(?<value>[^"'']*)(?<suffix>["''])'
    return [regex]::Replace(
        $Content,
        $versionPattern,
        {
            param($match)

            return "{0}{1}{2}" -f $match.Groups["prefix"].Value, $Version, $match.Groups["suffix"].Value
        }
    )
}

$targetFiles = Get-ChildItem -LiteralPath $PSScriptRoot -File | Where-Object { $_.Extension -in ".html", ".css", ".js" }
$updatedFiles = @()

foreach ($file in $targetFiles) {
    $content = Get-Content -LiteralPath $file.FullName -Raw -Encoding UTF8
    $updated = $content

    if ($file.Extension -eq ".html") {
        $updated = Update-HtmlContent -Content $content -Version $Version
    }

    if ($file.Extension -eq ".css") {
        $updated = Update-CssContent -Content $content -Version $Version
    }

    if ($file.Extension -eq ".js") {
        $updated = Update-JsContent -Content $content -Version $Version
    }

    if ($updated -ne $content) {
        Set-Content -LiteralPath $file.FullName -Value $updated -Encoding UTF8
        $updatedFiles += $file.Name
    }
}

if ($updatedFiles.Count -eq 0) {
    Write-Host "No se encontraron recursos locales para versionar."
} else {
    Write-Host "Version aplicada: $Version"
    Write-Host "Archivos actualizados ($($updatedFiles.Count)):"
    $updatedFiles | Sort-Object | ForEach-Object { Write-Host " - $_" }
}
