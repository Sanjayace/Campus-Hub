@echo off
setlocal enabledelayedexpansion

echo.
echo ============================================
echo   CampusHub - Development Server
echo ============================================
echo.

REM Check if node is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org
    pause
    exit /b 1
)

echo ✓ Node.js detected
echo.

REM Check if node_modules exists
if not exist "node_modules" (
    echo Installing dependencies...
    call npm install
    if errorlevel 1 (
        echo ERROR: Failed to install dependencies
        pause
        exit /b 1
    )
    echo ✓ Dependencies installed
    echo.
)

echo Starting development server...
echo.
echo ============================================
echo   Server will open on: http://localhost:8082
echo   (or next available port if 8082 is busy)
echo.
echo   Press Ctrl+C to stop the server
echo ============================================
echo.

call npm run dev

pause
