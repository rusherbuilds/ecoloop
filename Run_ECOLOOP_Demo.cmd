@echo off
setlocal
cd /d "%~dp0"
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
  echo Required AI workflow package is missing. Restore ECOLOOP_AI_Workflows_v0.3.zip.
  goto fail
)
echo Open http://127.0.0.1:8000 in your browser.
".venv\Scripts\python.exe" start.py --demo
if errorlevel 1 goto fail
exit /b 0
:fail
echo Setup or startup failed. See the message above and the README.
pause
exit /b 1

