# Creates a distributable zip of the skill, excluding secrets and generated files.
# Usage: .\package-for-distribution.ps1
# Output: ../crm-process-to-video.zip (one level up from the skill folder)

$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

$zipName = "crm-process-to-video.zip"
$zipPath = Join-Path (Split-Path $PSScriptRoot -Parent) $zipName

Write-Host ""
Write-Host "Packaging skill for distribution..." -ForegroundColor Cyan
Write-Host ""

# Excludes (never shipped):
#   .env             — contains secrets (user creates from .env.example)
#   node_modules/    — installer recreates with `npm install`
#   out/             — rendered MP4s (per-user output)
#   public/audio/    — generated WAVs (per-user output)
#   src/projects/    — per-user video projects (skill creates per invocation)
#   .git/            — git internals
#   .cache/, .work/  — Remotion temp

if (Test-Path $zipPath) { Remove-Item $zipPath -Force }

$exclude = @(
  "node_modules",
  "out",
  "public\audio",
  "src\projects",
  ".env",
  ".git",
  ".cache",
  ".work",
  "package-for-distribution.ps1",
  $zipName
)

# Build list of files to include
$files = Get-ChildItem -Recurse -File | Where-Object {
  $rel = $_.FullName.Substring($PSScriptRoot.Length + 1)
  foreach ($ex in $exclude) {
    if ($rel -like "$ex*" -or $rel -like "*\$ex*") { return $false }
  }
  return $true
}

Write-Host "  Including $($files.Count) files" -ForegroundColor Gray
Compress-Archive -Path ($files | ForEach-Object { $_.FullName }) -DestinationPath $zipPath -CompressionLevel Optimal

$sizeMB = [math]::Round((Get-Item $zipPath).Length / 1MB, 2)

Write-Host ""
Write-Host "✓ Done!" -ForegroundColor Green
Write-Host ""
Write-Host "  Output: $zipPath" -ForegroundColor White
Write-Host "  Size:   $sizeMB MB" -ForegroundColor White
Write-Host ""
Write-Host "How to share:" -ForegroundColor Cyan
Write-Host "  1. Send the zip to your colleague" -ForegroundColor Gray
Write-Host "  2. They extract to: C:\Users\<them>\.claude\skills\crm-process-to-video\" -ForegroundColor Gray
Write-Host "  3. They run: .\setup.ps1   (installs deps + creates .env)" -ForegroundColor Gray
Write-Host "  4. They open Claude Code and ask: 'build a video from examples/crm-complex'" -ForegroundColor Gray
Write-Host ""
