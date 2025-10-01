@echo off
echo ========================================
echo Starting F1 Tire Strategy Jupyter Notebook
echo ========================================
echo.

echo Activating virtual environment...
call f1_env\Scripts\activate.bat

echo.
echo Starting Jupyter Notebook...
echo The notebook will open in your default browser.
echo.
jupyter notebook Formula1_TireStratergy_Simulator.ipynb

pause
