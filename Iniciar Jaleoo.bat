@echo off
cd /d "%~dp0"
where node >nul 2>nul || (echo Instala Node.js 24 o posterior en el portatil. & pause & exit /b 1)
if not exist local.html node build.js
set PORT=3210
echo Para cerrar la sala pulsa Ctrl+C.
node server.js --open
pause
