@echo off
REM College Management System - Professional Backend Server Launcher
REM This script builds and starts the backend server

echo.
echo ===============================================
echo College Management System - Server Launcher
echo ===============================================
echo.

REM Check if Node.js is installed
node -v >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo [1/5] Installing dependencies...
call npm install --production
if errorlevel 1 (
    echo ERROR: Failed to install dependencies
    pause
    exit /b 1
)

echo.
echo [2/5] Installing server dependencies (express, helmet, compression)...
call npm install --save express helmet compression
if errorlevel 1 (
    echo WARNING: Failed to install some server dependencies, continuing...
)

echo.
echo [3/5] Building the project...
call npm run build
if errorlevel 1 (
    echo ERROR: Build failed!
    pause
    exit /b 1
)

echo.
echo [4/5] Clearing cache...
rmdir /s /q node_modules\.vite 2>nul

echo.
echo [5/5] Starting backend server...
echo.
echo ===============================================
echo ✓ Server is starting in production mode
echo ===============================================
echo.

REM Start the server
call node server.js

pause
