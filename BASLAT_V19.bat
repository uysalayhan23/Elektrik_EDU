@echo off
setlocal
if exist "%~dp0app\v19-local\index.html" (
  start "" "%~dp0app\v19-local\index.html"
  exit /b 0
)
powershell.exe -NoProfile -File "%~dp0V19_YEREL_AKTAR.ps1"
if errorlevel 1 pause
