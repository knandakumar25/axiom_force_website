<#
.SYNOPSIS
Starts the accounts API natively, then builds and serves the website.
.DESCRIPTION
Requires Node.js, the accounts API's Python venv
(axiom_force_unity/accounts/backend/.venv) and a running local PostgreSQL configured
through environment variables (see axiom_force_unity/accounts/.env.example). Both servers run as background processes in
this session; stop them with Stop-Process on the printed process ids.
.PARAMETER GameRoot
Folder with the accounts API. Defaults to axiom_force_unity/accounts beside this checkout.
#>
param([string]$GameRoot = (Join-Path (Split-Path $PSScriptRoot) 'axiom_force_unity\accounts'))

$ErrorActionPreference = 'Stop'
$game = (Resolve-Path -LiteralPath $GameRoot).Path
if (-not (Get-Command node -ErrorAction SilentlyContinue)) { throw 'Node.js was not found on PATH.' }

# The API applies its migrations on start, then serves on port 8000.
$python = Join-Path $game 'backend\.venv\Scripts\python.exe'
if (-not (Test-Path -LiteralPath $python)) { throw 'Create the accounts venv first (see axiom_force_unity/accounts/backend/README.md).' }
$api = Start-Process -PassThru -WindowStyle Hidden -WorkingDirectory (Join-Path $game 'backend') -FilePath $python -ArgumentList 'manage.py', 'serve'
Write-Output "Accounts API started (process $($api.Id))."

Push-Location $PSScriptRoot
try {
    npm ci
    if ($LASTEXITCODE -ne 0) { throw 'npm ci failed for the website.' }
    npm run build
    if ($LASTEXITCODE -ne 0) { throw 'The website build failed.' }
    $site = Start-Process -PassThru -WindowStyle Hidden -FilePath npm -ArgumentList 'run', 'preview', '--', '--host', '127.0.0.1', '--port', '5173'
    Write-Output "Website started at http://localhost:5173 (process $($site.Id))."
} finally { Pop-Location }
