@echo off
echo ========================================
echo   Italian Expressions Learning App
echo   First Time Setup
echo ========================================
echo.
echo Installing dependencies...
echo Please wait...
echo.
cd /d "%~dp0"
call npm install
echo.
echo ========================================
echo   Installation complete!
echo.
echo   To start the app, double-click:
echo   start.bat
echo ========================================
echo.
pause
