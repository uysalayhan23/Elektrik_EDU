@echo off
setlocal
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0V29_BUTUNLESTIR.ps1"
if errorlevel 1 pause
endlocal
