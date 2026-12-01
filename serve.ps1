param(
  [int]$Port = 8080,
  [switch]$NoBrowser
)

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$Port/")

try {
  $listener.Start()
} catch {
  Write-Host ""
  Write-Host "Gagal membuka port $Port." -ForegroundColor Red
  Write-Host "Kemungkinan port sudah dipakai, atau izin HttpListener ditolak." -ForegroundColor Yellow
  Write-Host ""
  Write-Host "Coba salah satu:" -ForegroundColor Yellow
  Write-Host "  1. Port lain:  .\serve.ps1 -Port 8090"
  Write-Host "  2. PowerShell sebagai Administrator"
  Write-Host "  3. Python:     python -m http.server 8080"
  Write-Host "  4. Node:       npx serve ."
  Write-Host ""
  exit 1
}

Write-Host ""
Write-Host "  Photobooth Natal K3R 2026" -ForegroundColor Yellow
Write-Host "  Berjalan di http://localhost:$Port/" -ForegroundColor Green
Write-Host "  Folder: $root"
Write-Host "  Tekan Ctrl+C untuk berhenti."
Write-Host ""

if (-not $NoBrowser) {
  Start-Process "http://localhost:$Port/"
}

$mimeMap = @{
  ".html"  = "text/html; charset=utf-8"
  ".css"   = "text/css; charset=utf-8"
  ".js"    = "application/javascript; charset=utf-8"
  ".json"  = "application/json; charset=utf-8"
  ".png"   = "image/png"
  ".jpg"   = "image/jpeg"
  ".jpeg"  = "image/jpeg"
  ".svg"   = "image/svg+xml"
  ".ico"   = "image/x-icon"
  ".woff2" = "font/woff2"
  ".md"    = "text/plain; charset=utf-8"
}

while ($listener.IsListening) {
  try {
    $ctx = $listener.GetContext()
    $req = $ctx.Request
    $res = $ctx.Response

    $path = $req.Url.LocalPath
    if ($path -eq "/") { $path = "/index.html" }

    $relative = $path.TrimStart("/")
    $file = Join-Path $root $relative

    # cegah akses keluar folder
    $fullRoot = [IO.Path]::GetFullPath($root)
    $fullFile = [IO.Path]::GetFullPath($file)
    if (-not $fullFile.StartsWith($fullRoot, [StringComparison]::OrdinalIgnoreCase)) {
      $res.StatusCode = 403
      $res.Close()
      continue
    }

    if (Test-Path $fullFile -PathType Leaf) {
      $ext = [IO.Path]::GetExtension($fullFile).ToLower()
      $mime = $mimeMap[$ext]
      if (-not $mime) { $mime = "application/octet-stream" }

      $bytes = [IO.File]::ReadAllBytes($fullFile)
      $res.ContentType = $mime
      $res.ContentLength64 = $bytes.Length
      $res.Headers.Add("Cache-Control", "no-store")
      $res.OutputStream.Write($bytes, 0, $bytes.Length)
    } else {
      $res.StatusCode = 404
      $body = [Text.Encoding]::UTF8.GetBytes("404 - File tidak ditemukan")
      $res.ContentType = "text/plain; charset=utf-8"
      $res.OutputStream.Write($body, 0, $body.Length)
    }
    $res.OutputStream.Close()
  } catch {
    if ($listener.IsListening) {
      Write-Host "Request error: $_" -ForegroundColor DarkYellow
    }
  }
}
