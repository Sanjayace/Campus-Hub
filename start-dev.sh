#!/bin/bash

# College Management System - Development Server Launcher
# This script starts the dev server with HMR support for network access

echo
echo "========================================"
echo "College Management System - Dev Server"
echo "========================================"
echo

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js is not installed!"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo "[1/3] Installing dependencies..."
npm install
if [ $? -ne 0 ]; then
    echo "ERROR: Failed to install dependencies"
    exit 1
fi

echo
echo "[2/3] Clearing cache..."
rm -rf node_modules/.vite

echo
echo "[3/3] Starting development server..."
echo
echo "========================================"
echo "✓ Dev server is starting"
echo "========================================"
echo

# Start the dev server
npm run dev
