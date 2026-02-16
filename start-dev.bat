@echo off
echo Checking for existing processes on port 3000...
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :3000 ^| findstr LISTENING') do (
    echo Killing process %%a on port 3000...
    taskkill /F /PID %%a >nul 2>&1
)
echo Waiting for port to be released...
timeout /t 3 /nobreak >nul

echo.
echo Starting Next.js Development Server...
echo.
echo The server will be available at: http://localhost:3000
echo Press Ctrl+C to stop the server
echo.
npm run dev
