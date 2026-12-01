param(
  [switch]$Preview
)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $root

if (-not (Get-Command vercel -ErrorAction SilentlyContinue)) {
  Write-Host "Vercel CLI belum terpasang." -ForegroundColor Yellow
  Write-Host "Pasang dulu dengan: npm i -g vercel"
  exit 1
}

if ($Preview) {
  vercel
} else {
  vercel --prod
}
