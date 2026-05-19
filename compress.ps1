$sourceDir = "public\deck-animation"
$targetDir = "public\deck-animation-compressed"

if (!(Test-Path -Path $targetDir)) {
    New-Item -ItemType Directory -Path $targetDir | Out-Null
}

$files = Get-ChildItem -Path $sourceDir -Filter *.png
$total = $files.Count
$count = 0

foreach ($file in $files) {
    $count++
    $newName = $file.Name.Replace('.png', '.jpg')
    $targetPath = Join-Path -Path $targetDir -ChildPath $newName
    
    # -y to overwrite without asking
    # -v error to keep it quiet
    # -q:v 5 to set jpeg quality (2-31, lower is better quality, 5 is high compression but decent quality)
    & ffmpeg -y -v error -i $file.FullName -q:v 5 $targetPath
    
    Write-Progress -Activity "Compressing Images" -Status "Processing $newName ($count of $total)" -PercentComplete (($count / $total) * 100)
}

Write-Host "Compression complete!"
