@echo off
setlocal
powershell.exe -NoProfile -File "%~dp0V19_YEREL_AKTAR.ps1"
if errorlevel 1 pause
