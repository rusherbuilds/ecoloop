[CmdletBinding()]
param(
    [switch]$NoBrowser
)

$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
$Root = $PSScriptRoot
$Frontend = Join-Path $Root 'frontend'
$DistIndex = Join-Path $Frontend 'dist\index.html'
$Requirements = Join-Path $Root 'requirements.txt'
$WorkflowManifest = Join-Path $Root 'ecoloop-workflows\ECOLOOP_AI_Workflows_v0.3\manifest.json'
$RuntimeDir = Join-Path $env:LOCALAPPDATA 'ECOLOOP\CairoDemo'
$BaseUrl = 'http://127.0.0.1:8000'
$HealthUrl = "$BaseUrl/api/v1/health"
$BuildMarker = 'ECOLOOP_AI_ARCHITECTURE_FICTIONAL_CITY_V2_1'
$PidFile = Join-Path $RuntimeDir 'server.pid'

New-Item -ItemType Directory -Force -Path $RuntimeDir | Out-Null

function Write-Step([string]$Message) {
    Write-Host "`n[ECOLOOP] $Message" -ForegroundColor Cyan
}

function Test-TcpPort([string]$HostName, [int]$Port) {
    $client = New-Object System.Net.Sockets.TcpClient
    try {
        $async = $client.BeginConnect($HostName, $Port, $null, $null)
        $ok = $async.AsyncWaitHandle.WaitOne(700)
        if (-not $ok) { return $false }
        $client.EndConnect($async)
        return $true
    }
    catch { return $false }
    finally { $client.Close() }
}

function Test-PythonVersion([string]$Exe) {
    try {
        & $Exe -c "import sys; raise SystemExit(0 if sys.version_info >= (3,11) else 2)" 2>$null
        return ($LASTEXITCODE -eq 0)
    }
    catch { return $false }
}

function Test-PythonDependencies([string]$Exe) {
    $code = "import fastapi,uvicorn,sqlalchemy,psycopg,numpy,scipy,ortools,jsonschema,rfc3339_validator,pydantic,starlette,yaml,multipart,openpyxl,pypdf,httpx"
    try {
        & $Exe -c $code 2>$null
        return ($LASTEXITCODE -eq 0)
    }
    catch { return $false }
}

function Get-PythonCandidates {
    $items = New-Object System.Collections.Generic.List[string]
    $venvPython = Join-Path $Root '.venv\Scripts\python.exe'
    if (Test-Path $venvPython) { $items.Add($venvPython) }

    $pythonCommand = Get-Command python -ErrorAction SilentlyContinue
    if ($pythonCommand -and $pythonCommand.Source) { $items.Add($pythonCommand.Source) }

    $pyCommand = Get-Command py -ErrorAction SilentlyContinue
    if ($pyCommand -and $pyCommand.Source) {
        $lines = & $pyCommand.Source -0p 2>$null
        foreach ($line in $lines) {
            if ($line -match '([A-Za-z]:\\.*?python(?:w)?\.exe)\s*$') {
                $candidate = $matches[1]
                if (Test-Path $candidate) { $items.Add($candidate) }
            }
        }
    }

    $unique = New-Object System.Collections.Generic.List[string]
    foreach ($item in $items) {
        if ($item -and -not $unique.Contains($item)) { $unique.Add($item) }
    }
    return ,$unique.ToArray()
}

function Test-FrontendBuildNeeded {
    if (-not (Test-Path $DistIndex)) { return $true }
    try {
        $stamp = (Get-Item $DistIndex).LastWriteTimeUtc
        $sources = @(Get-ChildItem (Join-Path $Frontend 'src') -File -Recurse) + @(Get-ChildItem $Frontend -File)
        if ($sources | Where-Object { $_.LastWriteTimeUtc -gt $stamp }) { return $true }
        $builtHtml = Get-Content $DistIndex -Raw
        return ($builtHtml -notmatch [regex]::Escape($BuildMarker))
    }
    catch { return $true }
}

try {
    Set-Location $Root
    Write-Host 'ECOLOOP NEXUS | Industrial City v2.1' -ForegroundColor Green
    Write-Host "Project: $Root"

    if (-not (Test-Path $WorkflowManifest)) {
        throw "AI workflow package is missing: $WorkflowManifest. Re-extract the complete ZIP before running."
    }
    if (-not (Test-Path $Requirements)) { throw 'requirements.txt is missing.' }

    # Do not silently reuse an older ECOLOOP server: it may still be serving a stale frontend.
    if (Test-TcpPort '127.0.0.1' 8000) {
        $health = $null
        try { $health = Invoke-RestMethod -Uri $HealthUrl -TimeoutSec 3 } catch { }
        if ($health -and $health.service -eq 'ECOLOOP NEXUS' -and $health.demo -eq $true) {
            Write-Step 'An older ECOLOOP demo is already listening on port 8000. Stopping it so this project folder can serve its own rebuilt frontend...'
            $owners = @()
            try { $owners = @(Get-NetTCPConnection -LocalPort 8000 -State Listen -ErrorAction Stop | Select-Object -ExpandProperty OwningProcess -Unique) } catch { }
            if (-not $owners -and (Test-Path $PidFile)) { $owners = @([int](Get-Content $PidFile -Raw).Trim()) }
            $stopped = $false
            foreach ($owner in $owners) {
                $procInfo = Get-CimInstance Win32_Process -Filter "ProcessId = $owner" -ErrorAction SilentlyContinue
                if ($procInfo -and $procInfo.CommandLine -match 'start\.py' -and $procInfo.CommandLine -match '--demo') {
                    Stop-Process -Id ([int]$owner) -Force -ErrorAction Stop
                    $stopped = $true
                    Write-Step "Stopped stale ECOLOOP backend process $owner."
                }
            }
            if (-not $stopped) { throw 'An ECOLOOP health endpoint is responding, but its owning process could not be safely identified. Stop the old ECOLOOP server manually, then rerun.' }
            Remove-Item $PidFile -Force -ErrorAction SilentlyContinue
            for ($wait = 0; $wait -lt 20 -and (Test-TcpPort '127.0.0.1' 8000); $wait++) { Start-Sleep -Milliseconds 500 }
            if (Test-TcpPort '127.0.0.1' 8000) { throw 'The old ECOLOOP server did not release port 8000. Stop it manually and rerun.' }
        }
        else {
            throw 'Port 8000 is occupied by another application. Stop that application or change its port before starting ECOLOOP.'
        }
    }

    Write-Step 'Checking installed Python environments...'
    $candidates = Get-PythonCandidates
    $pythonExe = $null
    $basePython = $null

    foreach ($candidate in $candidates) {
        if (-not (Test-Path $candidate)) { continue }
        if (-not (Test-PythonVersion $candidate)) { continue }
        if (-not $basePython -and $candidate -notlike '*\.venv\*') { $basePython = $candidate }
        if (Test-PythonDependencies $candidate) {
            $pythonExe = $candidate
            break
        }
    }

    if (-not $pythonExe) {
        $venvPython = Join-Path $Root '.venv\Scripts\python.exe'
        if (-not (Test-Path $venvPython)) {
            if (-not $basePython) { throw 'Python 3.11+ was not found. Install Python, then reopen PowerShell.' }
            Write-Step 'Creating a project-local Python environment (one-time setup)...'
            & $basePython -m venv (Join-Path $Root '.venv')
            if ($LASTEXITCODE -ne 0) { throw 'Could not create .venv.' }
        }
        $pythonExe = $venvPython
        if (-not (Test-PythonDependencies $pythonExe)) {
            Write-Step 'Installing missing Python dependencies (one-time setup)...'
            & $pythonExe -m pip install --disable-pip-version-check -r $Requirements
            if ($LASTEXITCODE -ne 0) { throw 'Python dependency installation failed. Check your internet connection and rerun this script.' }
        }
    }
    Write-Host "Python: $pythonExe" -ForegroundColor DarkGray

    if (-not (Test-PythonDependencies $pythonExe)) {
        throw 'Required Python packages are still missing. Check requirements.txt installation output.'
    }

    if (Test-FrontendBuildNeeded) {
        Write-Step 'Preparing the React interface (only needed on first run or after frontend changes)...'
        $nodeCommand = Get-Command node.exe -ErrorAction SilentlyContinue
        $npmPath = $null
        if ($nodeCommand -and $nodeCommand.Source) {
            $candidateNpmCmd = Join-Path (Split-Path $nodeCommand.Source) 'npm.cmd'
            if (Test-Path $candidateNpmCmd) { $npmPath = $candidateNpmCmd }
        }
        if (-not $npmPath) {
            $npmCmdCommand = Get-Command npm.cmd -ErrorAction SilentlyContinue
            if ($npmCmdCommand -and $npmCmdCommand.Source) { $npmPath = $npmCmdCommand.Source }
        }
        if (-not $nodeCommand -or -not $npmPath) {
            throw 'Node.js and npm are required because frontend/dist is missing or out of date. Install Node.js 22+, then rerun.'
        }
        $nodeMajor = 0
        $nodeVersion = (& $nodeCommand.Source -p "process.versions.node" 2>$null | Select-Object -First 1)
        if ($nodeVersion -match '^(\d+)') { $nodeMajor = [int]$matches[1] }
        if ($nodeMajor -lt 18) { throw "Node.js 18+ is required for Vite. Detected: $nodeVersion" }

        Push-Location $Frontend
        try {
            $nodeModules = Join-Path $Frontend 'node_modules'
            $tscShim = Join-Path $nodeModules '.bin\tsc.cmd'
            $viteShim = Join-Path $nodeModules '.bin\vite.cmd'
            if (-not (Test-Path (Join-Path $nodeModules 'elkjs')) -or -not (Test-Path $nodeModules) -or -not (Test-Path $tscShim) -or -not (Test-Path $viteShim)) {
                Write-Step 'Installing frontend packages (first run only)...'
                & $npmPath ci --no-audit --no-fund --prefer-offline
                if ($LASTEXITCODE -ne 0) { throw 'npm ci failed. Check the npm output and network connection.' }
            }
            Write-Step 'Building frontend...'
            & $npmPath run build
            if ($LASTEXITCODE -ne 0) { throw 'Frontend build failed. See the TypeScript/Vite errors above.' }
        }
        finally { Pop-Location }
    }
    else {
        Write-Step 'Frontend build is already current. Skipping npm install/build.'
    }

    if (-not (Test-Path $DistIndex)) { throw 'Frontend build did not produce frontend/dist/index.html.' }
    if ((Get-Content $DistIndex -Raw) -notmatch [regex]::Escape($BuildMarker)) { throw 'The generated frontend does not contain the expected AI Architecture Workspace build marker. The wrong source folder may have been built.' }

    $serverLog = Join-Path $RuntimeDir 'server.log'
    $serverErrorLog = Join-Path $RuntimeDir 'server-error.log'
    Remove-Item $serverLog, $serverErrorLog -Force -ErrorAction SilentlyContinue
    $entry = Join-Path $Root 'start.py'
    $arguments = '"' + $entry + '" --demo --host 127.0.0.1 --port 8000'

    Write-Step 'Starting the ECOLOOP backend...'
    $process = Start-Process -FilePath $pythonExe -ArgumentList $arguments -WorkingDirectory $Root -PassThru -WindowStyle Hidden -RedirectStandardOutput $serverLog -RedirectStandardError $serverErrorLog
    Set-Content -Path $PidFile -Value $process.Id -Encoding ASCII

    $ready = $false
    for ($i = 0; $i -lt 90; $i++) {
        Start-Sleep -Seconds 1
        if ($process.HasExited) { break }
        try {
            $health = Invoke-RestMethod -Uri $HealthUrl -TimeoutSec 2
            if ($health.service -eq 'ECOLOOP NEXUS' -and $health.demo -eq $true) {
                $ready = $true
                break
            }
        }
        catch { }
    }

    if (-not $ready) {
        if (-not $process.HasExited) { Stop-Process -Id $process.Id -Force -ErrorAction SilentlyContinue }
        Write-Host "`n--- Backend output ---" -ForegroundColor Yellow
        if (Test-Path $serverLog) { Get-Content $serverLog -Tail 35 }
        if (Test-Path $serverErrorLog) { Get-Content $serverErrorLog -Tail 60 }
        throw 'ECOLOOP did not become healthy within 90 seconds. Logs are saved in: ' + $RuntimeDir
    }

    try {
        $servedPage = Invoke-WebRequest -Uri ($BaseUrl + '/?build=ai-city-workspace-v2.1') -TimeoutSec 8 -UseBasicParsing
        if ($servedPage.Content -notmatch [regex]::Escape($BuildMarker)) { throw 'The running server is not serving the newly built AI Architecture Workspace. Check that start.py is using this project folder.' }
    }
    catch {
        if (-not $process.HasExited) { Stop-Process -Id $process.Id -Force -ErrorAction SilentlyContinue }
        throw "Frontend verification failed: $($_.Exception.Message)"
    }

    Write-Host "`nECOLOOP NEXUS is running successfully." -ForegroundColor Green
    Write-Host "URL: $BaseUrl" -ForegroundColor Green
    Write-Host "Backend PID: $($process.Id)" -ForegroundColor DarkGray
    Write-Host "Logs: $RuntimeDir" -ForegroundColor DarkGray
    if (-not $NoBrowser) { Start-Process ($BaseUrl + '/?build=ai-city-workspace-v2.1') }
    Write-Host 'To stop the demo, run: .\Stop_ECOLOOP_Demo.ps1' -ForegroundColor Cyan
    Write-Host 'The backend runs in the background; this PowerShell window can be closed.'
}
catch {
    Write-Host "`n[ECOLOOP ERROR] $($_.Exception.Message)" -ForegroundColor Red
    Write-Host 'If the problem persists, send the contents of the error above and the files in:' -ForegroundColor Yellow
    Write-Host $RuntimeDir -ForegroundColor Yellow
    Write-Host ''
    Read-Host 'Press Enter to close'
    exit 1
}
