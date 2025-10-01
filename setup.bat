@echo off
echo ========================================
echo F1 Tire Strategy Simulator Setup
echo ========================================
echo.

echo Step 1: Creating virtual environment...
python -m venv f1_env
if %errorlevel% neq 0 (
    echo Error creating virtual environment!
    pause
    exit /b 1
)

echo.
echo Step 2: Activating virtual environment...
call f1_env\Scripts\activate.bat

echo.
echo Step 3: Installing Python dependencies...
pip install --upgrade pip
pip install -r requirements.txt
if %errorlevel% neq 0 (
    echo Error installing dependencies!
    pause
    exit /b 1
)

echo.
echo Step 4: Creating necessary directories...
if not exist "dataset" mkdir dataset
if not exist "models" mkdir models
if not exist "logs" mkdir logs

echo.
echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo To run the Jupyter notebook:
echo 1. Run: run_notebook.bat
echo.
echo To run the web app:
echo 1. Run: run_webapp.bat
echo.
pause
