@echo off
setlocal
cd /d "%~dp0"
title Dinevo

where node >nul 2>&1
if errorlevel 1 goto :nonode
where npm >nul 2>&1
if errorlevel 1 goto :nonode

echo Installing packages...
call npm install --no-fund --no-audit
if errorlevel 1 goto :npmfail

if exist ".env" goto :ready

echo Creating a local .env for this computer...
node -e "const fs=require('fs'); const crypto=require('crypto'); const alphabet='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'; const secret=n=>Array.from(crypto.randomBytes(n), b=>alphabet[b-alphabet.length*Math.floor(b/alphabet.length)]).join(''); const password=secret(24); const text=['ADMIN_ID=admin','ADMIN_PASSWORD='+password,'SESSION_SECRET='+secret(48),'MENU_TOKEN_SECRET='+secret(48),'DATABASE_PATH=./data/dinevo.sqlite','APP_URL=http://localhost:3000','SUPABASE_URL=','SUPABASE_PUBLISHABLE_KEY=','SUPABASE_SECRET_KEY=','SUPABASE_JWKS_URL=',''].join('\r\n'); fs.writeFileSync('.env', text); console.log(''); console.log('Super admin login (saved in .env):'); console.log('  Username: admin'); console.log('  Password: '+password);"
if errorlevel 1 goto :envfail
if not exist ".env" goto :envfail

:ready
echo.
echo Sample restaurant menu
echo   Username: demo
echo   Password: demo1234
echo   Restaurant: Sitaram Dhaba
echo.
echo The sample menu is created the first time the app opens.
echo.

powershell -NoProfile -Command "try { Invoke-WebRequest -UseBasicParsing http://127.0.0.1:3000/ -TimeoutSec 2 | Out-Null; exit 0 } catch { exit 1 }"
if not errorlevel 1 goto :already

echo Starting Dinevo at http://localhost:3000
echo Leave this window open. Close it to stop the app.
echo.
start "" powershell -NoProfile -WindowStyle Hidden -Command "for ($try = 0; $try -lt 90; $try++) { try { Invoke-WebRequest -UseBasicParsing http://127.0.0.1:3000/ -TimeoutSec 2 | Out-Null; Start-Process 'http://localhost:3000'; exit 0 } catch { Start-Sleep -Seconds 1 } }"
call npm run dev
if errorlevel 1 goto :runfail
exit /b 0

:already
echo Dinevo is already running at http://localhost:3000
start "" http://localhost:3000
exit /b 0

:nonode
echo Node.js is not installed, or it is not on PATH.
echo Install Node.js 22 or newer from https://nodejs.org and run this file again.
pause
exit /b 1

:npmfail
echo.
echo npm install failed.
pause
exit /b 1

:envfail
echo.
echo Could not create .env.
pause
exit /b 1

:runfail
echo.
echo The app did not stay running.
pause
exit /b 1
