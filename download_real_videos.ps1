$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $PSScriptRoot
$videoDir = Join-Path $root "frontend\public\video"
$tmpDir = Join-Path $root "tmp-media-downloads"

New-Item -ItemType Directory -Force -Path $videoDir | Out-Null
New-Item -ItemType Directory -Force -Path $tmpDir | Out-Null

function Download-And-Trim($name, $url, $outFile, $start = "00:00:00") {
  $raw = Join-Path $tmpDir $name
  $out = Join-Path $videoDir $outFile
  Write-Host "Downloading $name ..."
  Invoke-WebRequest -Uri $url -OutFile $raw
  Write-Host "Trimming to 5 seconds: $outFile"
  ffmpeg -y -ss $start -i $raw -t 5 -vf "scale=1280:720:force_original_aspect_ratio=decrease,pad=1280:720:(ow-iw)/2:(oh-ih)/2,format=yuv420p" -an -c:v libx264 -preset veryfast -crf 25 -movflags +faststart $out
}

# 真实动态视频源：Wikimedia Commons
Download-And-Trim "potato-harvest.ogv" "https://upload.wikimedia.org/wikipedia/commons/c/c3/Oogst_van_pootaardappelen_Weeknummer_47-30_-_Open_Beelden_-_44239.ogv" "potato-field-live.mp4" "00:00:08"
Download-And-Trim "potato-harvest.ogv" "https://upload.wikimedia.org/wikipedia/commons/c/c3/Oogst_van_pootaardappelen_Weeknummer_47-30_-_Open_Beelden_-_44239.ogv" "potato-processing-live.mp4" "00:00:20"
Download-And-Trim "apple-harvest.webm" "https://upload.wikimedia.org/wikipedia/commons/8/81/Apple_harvest_in_South_Tyrol_2015_video.webm" "apple-orchard-live.mp4" "00:00:02"
Download-And-Trim "apple-harvest.webm" "https://upload.wikimedia.org/wikipedia/commons/8/81/Apple_harvest_in_South_Tyrol_2015_video.webm" "apple-processing-live.mp4" "00:00:08"
Download-And-Trim "corn-harvest.webm" "https://upload.wikimedia.org/wikipedia/commons/d/d0/Corn_biomass_harvest.webm" "corn-field-live.mp4" "00:00:03"
Download-And-Trim "corn-harvest.webm" "https://upload.wikimedia.org/wikipedia/commons/d/d0/Corn_biomass_harvest.webm" "corn-processing-live.mp4" "00:00:12"

Write-Host "Done. Videos saved to $videoDir"
