@echo off
title Sri Bhavani Automobiles - Full-Stack Server
set "PORTABLE_NODE=%LOCALAPPDATA%\nodejs\node-v26.15.0-win-x64\node.exe"
where node >nul 2>nul
if %errorlevel%==0 (
  set "NODE_BIN=node"
) else if exist "%PORTABLE_NODE%" (
  set "NODE_BIN=%PORTABLE_NODE%"
) else (
  echo Node.js not found, falling back to static PowerShell server...
  start "" "http://localhost:8080/"
  powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0serve.ps1"
  exit /b
)

echo ========================================================
echo  Sri Bhavani Automobiles - Full-Stack Backend Running
echo  Local PC:      http://localhost:8080/
echo  API Health:    http://localhost:8080/api/health
echo ========================================================
start "" "http://localhost:8080/"
"%NODE_BIN%" "%~dp0server.js"
pause
