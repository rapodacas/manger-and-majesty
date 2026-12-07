@echo off
REM Opens TCP port 3737 (Private network) so your phone/TV can reach Sermon Remote.
REM Double-click this file, then click "Yes" on the User Account Control prompt.
powershell -NoProfile -Command "Start-Process powershell -Verb RunAs -ArgumentList '-NoProfile','-Command','New-NetFirewallRule -DisplayName ''Sermon Remote 3737'' -Direction Inbound -Action Allow -Protocol TCP -LocalPort 3737 -Profile Private,Domain | Out-Null; Write-Host ''Firewall opened for port 3737.''; Start-Sleep 2'"
echo.
echo If a blue window flashed and you clicked Yes, the port is now open.
echo Test: open http://192.168.0.177:3737/remote on your phone.
pause
