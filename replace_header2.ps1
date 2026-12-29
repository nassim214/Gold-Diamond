$files = Get-ChildItem -Filter *.html
foreach ($f in $files) {
    $content = Get-Content $f.FullName -Raw
    
    # 1. Replace the entire <header>... </header> block
    if ($content -match '(?is)<header.*?</header>') {
        $content = $content -replace '(?is)<!-- HEADER -->\s*', ''
        $content = $content -replace '(?is)<header[^>]*>.*?</header>', '<!-- Header Component -->
    <div id="global-header"></div>'
        Set-Content $f.FullName $content
        Write-Host "Replaced header in: $($f.Name)"
    }
}
