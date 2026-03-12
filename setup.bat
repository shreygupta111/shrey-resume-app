@echo off
echo.
echo ==========================================
echo   Shrey Resume App - Windows Setup
echo ==========================================
echo.

echo Checking Python...
python --version >nul 2>&1 || (echo ERROR: Python not found. Install from python.org & exit /b 1)
echo OK - Python found

echo Checking Node...
node --version >nul 2>&1 || (echo ERROR: Node.js not found. Install from nodejs.org & exit /b 1)
echo OK - Node found

echo.
echo Setting up backend...
cd backend
python -m venv venv
call venv\Scripts\activate.bat
pip install -r requirements.txt --quiet
call venv\Scripts\deactivate.bat
cd ..
echo OK - Backend ready

echo.
echo Setting up frontend...
cd frontend
npm install
cd ..
echo OK - Frontend ready

echo.
echo ==========================================
echo   Setup complete!
echo   Run: start.bat to launch the app
echo ==========================================
