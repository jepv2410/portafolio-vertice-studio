$ErrorActionPreference = "Stop"

# Refresh PATH from Machine and User environment variables
$machinePath = [Environment]::GetEnvironmentVariable("Path", "Machine")
$userPath = [Environment]::GetEnvironmentVariable("Path", "User")
$extraPaths = @(
    "C:\Program Files\Git\cmd",
    "$env:LOCALAPPDATA\Programs\Git\cmd",
    "$env:LOCALAPPDATA\Microsoft\WinGet\Links"
) + (Get-ChildItem "C:\Program Files\Blender Foundation\Blender*" -Directory -ErrorAction SilentlyContinue | Select-Object -ExpandProperty FullName)

$combined = ($machinePath, $userPath, ($extraPaths -join ";")) -join ";"
$env:Path = ($combined -split ";" | Where-Object { $_ -and (Test-Path $_) } | Select-Object -Unique) -join ";"

$root = Split-Path -Parent $PSScriptRoot
Set-Location $root

$failures = 0
function Check-Step {
    param([string]$Name, [scriptblock]$Action)
    $global:LASTEXITCODE = 0
    try {
        $out = & $Action 2>&1
        if ($LASTEXITCODE -and $LASTEXITCODE -ne 0) {
            throw ($out | Out-String)
        }
        $first = ($out | Out-String).Trim().Split("`n")[0].Trim()
        Write-Host "[OK]   $Name -> $first" -ForegroundColor Green
    } catch {
        Write-Host "[FAIL] $Name -> $($_.Exception.Message)" -ForegroundColor Red
        $script:failures++
    }
}

Write-Host "=== OBSIDIAN HERMETIC DOCTOR ===" -ForegroundColor Cyan

# System CLIs
Check-Step "Git" { git --version }
Check-Step "FFmpeg" { ffmpeg -version }
Check-Step "FFprobe" { ffprobe -version }
Check-Step "Blender" { blender --version }
Check-Step "Node" { node --version }
Check-Step "npm" { npm --version }

# Backend (Python venv + Ruff + Pytest + Core packages)
Check-Step "Python venv" { & "$root\venv\Scripts\python.exe" --version }
Check-Step "Python stack imports" {
    & "$root\venv\Scripts\python.exe" -c "import flask, flask_cors, dotenv, docx, pypdf, openpyxl, PIL, pytest; print('all imports ok')"
}
Check-Step "Ruff check" { & "$root\venv\Scripts\ruff.exe" check backend }
Check-Step "Pytest" { & "$root\venv\Scripts\pytest.exe" }

# Frontend (ESLint + Prettier + Build + Sharp + Three)
Check-Step "Frontend ESLint" { Push-Location "$root\frontend"; try { npm run lint } finally { Pop-Location } }
Check-Step "Frontend Prettier" { Push-Location "$root\frontend"; try { npm run format:check } finally { Pop-Location } }
Check-Step "Frontend Vite build" { Push-Location "$root\frontend"; try { npm run build } finally { Pop-Location } }
Check-Step "Node sharp + three" {
    Push-Location "$root\frontend"
    try {
        node --input-type=module -e "const s = (await import('sharp')).default; const t = await import('three'); console.log('sharp=' + s.versions.sharp + ' three=r' + t.REVISION)"
    } finally { Pop-Location }
}

# VS Code extensions
Check-Step "VS Code extensions" {
    $exts = & code --list-extensions
    $req = @("ms-python.python", "charliermarsh.ruff", "dbaeumer.vscode-eslint", "esbenp.prettier-vscode")
    $missing = $req | Where-Object { $exts -notcontains $_ }
    if ($missing.Count -gt 0) { throw "Missing: $($missing -join ', ')" }
    "4/4 installed"
}

# Git repository health
Check-Step "Git repo" { git rev-parse --is-inside-work-tree }

if ($failures -gt 0) {
    Write-Host "`nDoctor finished with $failures failure(s)." -ForegroundColor Red
    exit 1
}

Write-Host "`nEnvironment is HERMETIC (0 errors)." -ForegroundColor Green
exit 0
