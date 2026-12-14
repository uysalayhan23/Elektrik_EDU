@echo off
setlocal
if not exist "%~dp0index.html" (
  echo Elektrik EDU: index.html bulunamadi.
  pause
  exit /b 1
)
start "" "%~dp0index.html"
endlocal
