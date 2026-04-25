# crm-process-to-video — first-time setup automation
# Usage: .\setup.ps1
#
# Verifies prerequisites, installs npm dependencies, and creates .env from template.

$ErrorActionPreference = "Stop"

Write-Host ""
Write-Host "╔════════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║   crm-process-to-video — First-time Setup  ║" -ForegroundColor Cyan
Write-Host "╚════════════════════════════════════════════╝" -ForegroundColor Cyan
Write-Host ""

Set-Location $PSScriptRoot

# ── 1. Check Node.js ─────────────────────────────────────────
Write-Host "[1/4] Checking Node.js..." -ForegroundColor Yellow
try {
  $nodeVersion = & node --version 2>&1
  if ($nodeVersion -match "v(\d+)") {
    $major = [int]$matches[1]
    if ($major -lt 18) {
      Write-Host "  ✗ Node.js $nodeVersion is too old. Need v18+. Get from https://nodejs.org/" -ForegroundColor Red
      exit 1
    }
    Write-Host "  ✓ Node.js $nodeVersion" -ForegroundColor Green
  }
} catch {
  Write-Host "  ✗ Node.js not found. Install from https://nodejs.org/ (LTS recommended)." -ForegroundColor Red
  exit 1
}

# ── 2. Install npm dependencies ──────────────────────────────
Write-Host ""
Write-Host "[2/4] Installing npm dependencies (~2 minutes)..." -ForegroundColor Yellow
if (Test-Path "node_modules") {
  Write-Host "  ✓ node_modules already present (skipping install)" -ForegroundColor Green
} else {
  & npm install
  if ($LASTEXITCODE -ne 0) {
    Write-Host "  ✗ npm install failed." -ForegroundColor Red
    exit 1
  }
  Write-Host "  ✓ Dependencies installed" -ForegroundColor Green
}

# ── 3. Create .env from template ─────────────────────────────
Write-Host ""
Write-Host "[3/4] Setting up .env..." -ForegroundColor Yellow
if (Test-Path ".env") {
  Write-Host "  ✓ .env already exists (not overwriting)" -ForegroundColor Green
} else {
  if (-not (Test-Path ".env.example")) {
    Write-Host "  ✗ .env.example not found." -ForegroundColor Red
    exit 1
  }
  Copy-Item ".env.example" ".env"
  Write-Host "  ✓ .env created from template" -ForegroundColor Green
}

# ── 4. Prompt for API key if missing ─────────────────────────
Write-Host ""
Write-Host "[4/4] Checking GOOGLE_TTS_API_KEY..." -ForegroundColor Yellow
$envContent = Get-Content ".env" -Raw
$keyLine = ($envContent -split "`n" | Where-Object { $_ -match "^GOOGLE_TTS_API_KEY=" })
$keyValue = if ($keyLine) { ($keyLine -split "=", 2)[1].Trim() } else { "" }

if ([string]::IsNullOrWhiteSpace($keyValue)) {
  Write-Host "  No API key set yet." -ForegroundColor Gray
  Write-Host ""
  Write-Host "  Get one at: console.cloud.google.com → APIs & Services → Credentials" -ForegroundColor Gray
  Write-Host "  Make sure 'Cloud Text-to-Speech API' is enabled in your project." -ForegroundColor Gray
  Write-Host ""
  $apiKey = Read-Host "  Paste your API key (or press Enter to skip — you can edit .env later)"
  if (-not [string]::IsNullOrWhiteSpace($apiKey)) {
    if ($apiKey -notmatch "^AIzaSy") {
      Write-Host "  ⚠ Warning: Google Cloud API keys usually start with 'AIzaSy'. Continuing anyway." -ForegroundColor Yellow
    }
    $newContent = $envContent -replace "GOOGLE_TTS_API_KEY=.*", "GOOGLE_TTS_API_KEY=$apiKey"
    Set-Content ".env" -Value $newContent -NoNewline
    Write-Host "  ✓ API key saved to .env" -ForegroundColor Green
  } else {
    Write-Host "  ⚠ Skipped — edit .env manually before first run." -ForegroundColor Yellow
  }
} else {
  Write-Host "  ✓ API key already configured" -ForegroundColor Green
}

# ── Done ─────────────────────────────────────────────────────
Write-Host ""
Write-Host "╔════════════════════════════════════════════╗" -ForegroundColor Green
Write-Host "║                Setup complete!             ║" -ForegroundColor Green
Write-Host "╚════════════════════════════════════════════╝" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor White
Write-Host "  1. Open Claude Code in this folder" -ForegroundColor Gray
Write-Host "  2. Ask:  'build a video from examples/crm-complex'" -ForegroundColor Gray
Write-Host "  3. Or:   'תבנה לי סרטון מהקובץ <your-html>'" -ForegroundColor Gray
Write-Host ""
Write-Host "Docs: README.md (overview) · INSTALL.md (full setup) · SKILL.md (Claude instructions)" -ForegroundColor Gray
Write-Host ""
