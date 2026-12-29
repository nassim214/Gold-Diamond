$files = Get-ChildItem -Filter *.html
foreach ($f in $files) {
    $content = Get-Content $f.FullName -Raw
    
    # 1. Replace the entire <header>... </header> block
    if ($content -match '(?is)<header>.*?</header>') {
        $content = $content -replace '(?is)<!-- HEADER -->', ''
        $content = $content -replace '(?is)<header>.*?</header>', '<!-- Header Component -->
    <div id="global-header"></div>'
    }

    # 2. Inject CSS Link if not present
    if ($content -notmatch 'header-clean\.css') {
        $content = $content -replace '(?i)</head>', '    <link rel="stylesheet" href="css/header-clean.css?v=1.0">
</head>'
    }

    # 3. Inject JS Link if not present
    if ($content -notmatch 'header-component\.js') {
        $content = $content -replace '(?i)</body>', '    <script src="js/header-component.js?v=1.0"></script>
</body>'
    }

    Set-Content $f.FullName $content
    Write-Host "Processed:$($f.Name)"
}
