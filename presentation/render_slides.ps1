$ErrorActionPreference = 'Stop'
$src = (Resolve-Path 'HackNova-2026.pptx').Path
$outDir = Join-Path (Get-Location).Path 'slides'
if (-not (Test-Path $outDir)) { New-Item -ItemType Directory -Path $outDir | Out-Null }
Get-ChildItem $outDir -Filter 'slide-*.png' | Remove-Item -Force

$app = New-Object -ComObject PowerPoint.Application
$app.Visible = -1
try {
    $pres = $app.Presentations.Open($src)
    foreach ($slide in $pres.Slides) {
        $file = Join-Path $outDir ('slide-{0:D2}.png' -f $slide.SlideIndex)
        $slide.Export($file, 'PNG', 1600, 900)
    }
    Write-Output ('Exported ' + $pres.Slides.Count + ' slides')
    $pres.Close()
} finally {
    $app.Quit()
    [System.Runtime.InteropServices.Marshal]::ReleaseComObject($app) | Out-Null
}
