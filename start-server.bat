@echo off
title Sri Bhavani Automobiles - Local & Network Web Server
echo ========================================================
echo  Sri Bhavani Automobiles - Web Server Running
echo  Local PC:      http://localhost:8080/
echo ========================================================
start "" "http://localhost:8080/"
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0serve.ps1"
pause
