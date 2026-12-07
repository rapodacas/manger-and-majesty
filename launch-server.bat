@echo off
REM The Manger & the Majesty - starts the Sermon Remote server (display + phone controller).
start "MangerMajestyRemote" /min "%ProgramFiles%\nodejs\node.exe" "%~dp0server.cjs"
echo The Manger ^& the Majesty - remote is starting...
echo.
echo   DISPLAY (laptop/TV):  http://localhost:3737      or   http://192.168.0.177:3737
echo   CONTROLLER (phone):   http://192.168.0.177:3737/remote
echo.
echo You can close this window - the server keeps running (minimized).
timeout /t 6 >nul
