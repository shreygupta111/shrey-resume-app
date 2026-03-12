@echo off
echo Starting Shrey Resume App...
echo.
echo Backend  -^> http://localhost:8000
echo Frontend -^> http://localhost:3000
echo API Docs -^> http://localhost:8000/docs
echo.
echo Press Ctrl+C in each window to stop
echo.

start "Backend - FastAPI" cmd /k "cd backend && venv\Scripts\activate && uvicorn main:app --reload --port 8000"
timeout /t 2 >nul
start "Frontend - React" cmd /k "cd frontend && npm run dev"
