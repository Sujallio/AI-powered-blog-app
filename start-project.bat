@echo off
REM Start MongoDB, Backend, and Frontend for Blog Project

echo.
echo ========================================
echo Blog Application - Quick Start
echo ========================================
echo.

REM Check MongoDB
echo Checking MongoDB status...
sc query MongoDB >nul 2>&1
if errorlevel 1 (
    echo.
    echo WARNING: MongoDB service not found!
    echo Please install MongoDB Community Server from:
    echo https://www.mongodb.com/try/download/community
    echo.
    pause
    exit /b 1
)

REM Start MongoDB if not running
for /f "tokens=3" %%A in ('sc query MongoDB ^| find "STATE"') do set "MongoState=%%A"
if not "%MongoState%"=="RUNNING" (
    echo Starting MongoDB...
    net start MongoDB
    echo MongoDB started.
) else (
    echo MongoDB is already running.
)

echo.
echo ========================================
echo Starting Backend Server...
echo ========================================
echo.

REM Open new window for backend
start "Blog Backend Server" cmd /k "cd /d C:\Users\sujal\Documents\Blog\Server && npm run server"

echo Waiting for backend to start (10 seconds)...
timeout /t 10 /nobreak

echo.
echo ========================================
echo Starting Frontend Server...
echo ========================================
echo.

REM Open new window for frontend
start "Blog Frontend Server" cmd /k "cd /d C:\Users\sujal\Documents\Blog\client && npm run dev"

echo.
echo ========================================
echo Project Started!
echo ========================================
echo.
echo Frontend: http://localhost:5173
echo Backend:  http://localhost:3000
echo MongoDB Compass: mongodb://localhost:27017
echo.
echo NOTE: You now have 3 windows open:
echo   1. Main (this window) - Can close after starting
echo   2. Backend Server
echo   3. Frontend Server
echo.
echo Press any key to close this window...
pause >nul
exit
