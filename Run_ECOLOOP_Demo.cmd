@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js 22 or later is required to build the React frontend.
  goto fail
)
where npm >nul 2>nul
if errorlevel 1 goto fail
if not exist ".venv\Scripts\python.exe" (
  py -3.12 -m venv .venv
  if errorlevel 1 goto fail
)
if not exist ".venv\requirements-v3.ok" (
  ".venv\Scripts\python.exe" -m pip install -r requirements.txt
  if errorlevel 1 goto fail
  echo ready>".venv\requirements-v3.ok"
)
if not exist "ecoloop-workflows\ECOLOOP_AI_Workflows_v0.3\manifest.json" (
  echo Required AI workflow package is missing. Restore ECOLOOP_AI_Workflows_v0.3.
  goto fail
)
echo Building the two-tab React demo...
cd frontend
if not exist node_modules npm ci --no-audit --no-fund
if errorlevel 1 goto fail
npm run build
if errorlevel 1 goto fail
cd ..
echo Open http://127.0.0.1:8000 in your browser.
".venv\Scripts\python.exe" start.py --demo
if errorlevel 1 goto fail
exit /b 0
:fail
echo Setup, frontend build or startup failed. See the message above and README.md.
pause
exit /b 1
