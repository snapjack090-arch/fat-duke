# Zet het gereedschap op de pc van de eigenaar klaar. Gebruik vanuit de hoofdmap: . .\studio\pc-omgeving.ps1
# De map gereedschap/ staat alleen op de pc en gaat niet mee naar GitHub.
$gereedschap = Join-Path (Split-Path $PSScriptRoot) 'gereedschap'
$env:PATH = "$gereedschap\node;$gereedschap\git\cmd;$gereedschap\ffmpeg\bin;$env:PATH"
$env:FFMPEG = "$gereedschap\ffmpeg\bin\ffmpeg.exe"
$env:FFPROBE = "$gereedschap\ffmpeg\bin\ffprobe.exe"
$env:KOKORO_CACHE = "$gereedschap\kokoro"
foreach ($f in "$gereedschap\node\node.exe", "$gereedschap\git\cmd\git.exe", $env:FFMPEG, $env:FFPROBE, $env:KOKORO_CACHE) {
  if (-not (Test-Path $f)) { Write-Warning "Ontbreekt: $f" }
}
