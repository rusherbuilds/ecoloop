$ErrorActionPreference = 'Stop'
$RuntimeDir = Join-Path $env:LOCALAPPDATA 'ECOLOOP\CairoDemo'
$PidFile = Join-Path $RuntimeDir 'server.pid'
if (-not (Test-Path $PidFile)) {
    Write-Host 'No ECOLOOP PID file found. The demo may already be stopped.' -ForegroundColor Yellow
    exit 0
}
try {
    $serverId = [int](Get-Content $PidFile -Raw).Trim()
    $process = Get-CimInstance Win32_Process -Filter "ProcessId = $serverId" -ErrorAction SilentlyContinue
    if ($process -and $process.CommandLine -match 'start\.py' -and $process.CommandLine -match [regex]::Escape((Join-Path $PSScriptRoot 'start.py')) -and $process.CommandLine -match '--demo') {
        Stop-Process -Id $serverId -Force
        Write-Host 'ECOLOOP backend stopped.' -ForegroundColor Green
    }
    else {
        Write-Host 'The recorded ECOLOOP process is not running. No other process was stopped.' -ForegroundColor Yellow
    }
}
catch {
    Write-Host "Could not stop ECOLOOP: $($_.Exception.Message)" -ForegroundColor Red
    exit 1
}
finally {
    Remove-Item $PidFile -Force -ErrorAction SilentlyContinue
}
