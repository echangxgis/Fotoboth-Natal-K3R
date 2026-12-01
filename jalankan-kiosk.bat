@echo off
rem Buka photobooth dalam mode kios (layar penuh, tanpa alamat).
rem Jalankan serve.ps1 lebih dulu di folder ini.
rem Contoh: jalankan-kiosk.bat 8090

set PORT=8080
if not "%~1"=="" set PORT=%~1
set URL=http://localhost:%PORT%/

set CHROME=C:\Program Files\Google\Chrome\Application\chrome.exe
if not exist "%CHROME%" set CHROME=C:\Program Files (x86)\Google\Chrome\Application\chrome.exe
if not exist "%CHROME%" set CHROME=%LOCALAPPDATA%\Google\Chrome\Application\chrome.exe

if not exist "%CHROME%" (
  echo Chrome tidak ditemukan. Buka %URL% manual di browser.
  pause
  exit /b 1
)

start "" "%CHROME%" --kiosk %URL% --autoplay-policy=no-user-gesture-required --disable-pinch --disable-features=Translate
