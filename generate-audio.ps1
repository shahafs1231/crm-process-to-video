param(
  [Parameter(Mandatory=$true)] [string]$Project
)
$env:PATH = "C:\Program Files\nodejs;" + $env:PATH
Set-Location $PSScriptRoot
& "C:\Program Files\nodejs\npx.cmd" ts-node --project tsconfig.node.json scripts/generate-audio.ts --project=$Project
