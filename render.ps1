param(
  [Parameter(Mandatory=$true)] [string]$CompositionId,
  [Parameter(Mandatory=$true)] [string]$OutName
)
$env:PATH = "C:\Program Files\nodejs;" + $env:PATH
Set-Location $PSScriptRoot
New-Item -ItemType Directory -Force -Path "out" | Out-Null
& "C:\Program Files\nodejs\npx.cmd" remotion render src/index.ts $CompositionId "out/$OutName.mp4"
