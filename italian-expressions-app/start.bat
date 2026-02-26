@echo off
echo ========================================
echo   Italian Expressions Learning App
echo ========================================
echo.
echo Starting the application...
echo Please wait 30 seconds...
echo.
cd /d "%~dp0"

REM Suppress known Node/Webpack deprecation warnings from react-scripts
set "NODE_OPTIONS=--disable-warning=DEP0176 --disable-warning=DEP_WEBPACK_DEV_SERVER_ON_AFTER_SETUP_MIDDLEWARE --disable-warning=DEP_WEBPACK_DEV_SERVER_ON_BEFORE_SETUP_MIDDLEWARE"

REM Start the React app in the background
start /B call npm start

REM Wait for 30 seconds to let the app compile
echo Waiting for app to compile...
timeout /t 30 /nobreak > nul

REM Open browser
echo Opening browser...
start "" http://localhost:3000
