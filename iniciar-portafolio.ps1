$ErrorActionPreference = "Stop"

# Refresh PATH so node/npm are always discoverable
$machinePath = [Environment]::GetEnvironmentVariable("Path", "Machine")
$userPath = [Environment]::GetEnvironmentVariable("Path", "User")
$combinedPath = ($machinePath, $userPath, $env:Path) -join ";"
$env:Path = ($combinedPath -split ";" | Where-Object { $_ -and (Test-Path $_) } | Select-Object -Unique) -join ";"

$root = $PSScriptRoot
$pythonExe = Join-Path $root "vertice-studio\venv\Scripts\python.exe"
$npmCmd = (Get-Command npm.cmd -ErrorAction Stop).Source

if (-not (Test-Path $pythonExe)) {
    throw "No se encontro Python venv en: $pythonExe"
}

$logsDir = Join-Path $root ".logs"
if (-not (Test-Path $logsDir)) {
    New-Item -ItemType Directory -Path $logsDir -Force | Out-Null
}

$apps = @(
    @{
        Code        = "00"
        Name        = "Vertice Studio (Cuartel General)"
        BackendDir  = Join-Path $root "vertice-studio"
        BackendApp  = Join-Path $root "vertice-studio\backend\app.py"
        BackendPort = 5000
        FrontendDir = Join-Path $root "vertice-studio\frontend"
        FrontendPort = 5173
    },
    @{
        Code        = "01"
        Name        = "Brasa & Miga"
        BackendDir  = Join-Path $root "proyectos\01-brasa-y-miga"
        BackendApp  = Join-Path $root "proyectos\01-brasa-y-miga\backend\app.py"
        BackendPort = 5001
        FrontendDir = Join-Path $root "proyectos\01-brasa-y-miga"
        FrontendPort = 5174
    },
    @{
        Code        = "02"
        Name        = "Nomada Urbano"
        BackendDir  = Join-Path $root "proyectos\02-nomada-urbano"
        BackendApp  = Join-Path $root "proyectos\02-nomada-urbano\backend\app.py"
        BackendPort = 5002
        FrontendDir = Join-Path $root "proyectos\02-nomada-urbano"
        FrontendPort = 5175
    },
    @{
        Code        = "03"
        Name        = "Bodegon Central"
        BackendDir  = Join-Path $root "proyectos\03-bodegon-central"
        BackendApp  = Join-Path $root "proyectos\03-bodegon-central\backend\app.py"
        BackendPort = 5003
        FrontendDir = Join-Path $root "proyectos\03-bodegon-central"
        FrontendPort = 5176
    },
    @{
        Code        = "04"
        Name        = "Atelier Corte & Barba"
        BackendDir  = Join-Path $root "proyectos\04-atelier-corte-y-barba"
        BackendApp  = Join-Path $root "proyectos\04-atelier-corte-y-barba\backend\app.py"
        BackendPort = 5004
        FrontendDir = Join-Path $root "proyectos\04-atelier-corte-y-barba"
        FrontendPort = 5177
    },
    @{
        Code        = "05"
        Name        = "Dulce Horno"
        BackendDir  = Join-Path $root "proyectos\05-dulce-horno"
        BackendApp  = Join-Path $root "proyectos\05-dulce-horno\backend\app.py"
        BackendPort = 5005
        FrontendDir = Join-Path $root "proyectos\05-dulce-horno"
        FrontendPort = 5178
    }
)

$processes = New-Object System.Collections.Generic.List[object]
$prevFlaskDebug = $env:FLASK_DEBUG
$prevPyUnbuffered = $env:PYTHONUNBUFFERED
$env:FLASK_DEBUG = "false"
$env:PYTHONUNBUFFERED = "1"

function Stop-ProcessTree {
    param([int]$ProcessId)
    if ($ProcessId -le 0) { return }
    try {
        & taskkill.exe /PID $ProcessId /T /F 2>$null | Out-Null
    } catch {
        Stop-Process -Id $ProcessId -Force -ErrorAction SilentlyContinue
    }
}

try {
    Write-Host ""
    Write-Host "=== PORTAFOLIO MEJORA TU LOCAL :: INICIANDO 6 APPS FULL-STACK ===" -ForegroundColor Cyan

    foreach ($app in $apps) {
        if (-not (Test-Path $app.BackendApp)) {
            throw "Falta backend: $($app.BackendApp)"
        }
        if (-not (Test-Path (Join-Path $app.FrontendDir "package.json"))) {
            throw "Falta package.json en: $($app.FrontendDir)"
        }

        $beOut = Join-Path $logsDir "$($app.Code)-backend.out.log"
        $beErr = Join-Path $logsDir "$($app.Code)-backend.err.log"
        $beProc = Start-Process -FilePath $pythonExe `
            -ArgumentList @($app.BackendApp) `
            -WorkingDirectory $app.BackendDir `
            -NoNewWindow `
            -RedirectStandardOutput $beOut `
            -RedirectStandardError $beErr `
            -PassThru
        $processes.Add([PSCustomObject]@{ Label = "$($app.Code) API (:$($app.BackendPort))"; Proc = $beProc })

        $feOut = Join-Path $logsDir "$($app.Code)-frontend.out.log"
        $feErr = Join-Path $logsDir "$($app.Code)-frontend.err.log"
        $feProc = Start-Process -FilePath $npmCmd `
            -ArgumentList @("run", "dev", "--", "--host", "127.0.0.1", "--port", "$($app.FrontendPort)") `
            -WorkingDirectory $app.FrontendDir `
            -NoNewWindow `
            -RedirectStandardOutput $feOut `
            -RedirectStandardError $feErr `
            -PassThru
        $processes.Add([PSCustomObject]@{ Label = "$($app.Code) Web (:$($app.FrontendPort))"; Proc = $feProc })
    }

    Start-Sleep -Seconds 2

    Write-Host ""
    Write-Host "Servidores activos (Frontend Vite + Backend Flask SQLite):" -ForegroundColor Green
    foreach ($app in $apps) {
        Write-Host ("  [{0}] {1,-28} -> http://localhost:{2}   (API http://127.0.0.1:{3})" -f `
            $app.Code, $app.Name, $app.FrontendPort, $app.BackendPort) -ForegroundColor White
    }
    Write-Host ""
    Write-Host "Logs en: $logsDir" -ForegroundColor DarkGray
    Write-Host "Presiona Ctrl+C para detener limpiamente los 12 servidores..." -ForegroundColor Yellow

    while ($true) {
        Start-Sleep -Milliseconds 500
    }
}
finally {
    Write-Host ""
    Write-Host "Deteniendo todos los servidores del portafolio..." -ForegroundColor Yellow
    foreach ($entry in $processes) {
        if ($entry.Proc -and -not $entry.Proc.HasExited) {
            Stop-ProcessTree -ProcessId $entry.Proc.Id
        }
    }
    if ($null -eq $prevFlaskDebug) {
        Remove-Item Env:FLASK_DEBUG -ErrorAction SilentlyContinue
    } else {
        $env:FLASK_DEBUG = $prevFlaskDebug
    }
    if ($null -eq $prevPyUnbuffered) {
        Remove-Item Env:PYTHONUNBUFFERED -ErrorAction SilentlyContinue
    } else {
        $env:PYTHONUNBUFFERED = $prevPyUnbuffered
    }
    Write-Host "Todos los procesos detenidos." -ForegroundColor Green
}
