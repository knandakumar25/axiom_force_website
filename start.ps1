<#
.SYNOPSIS
Starts the game's database and accounts API, then builds and starts the shared site.
.PARAMETER GameRoot
Folder with the accounts compose.yaml. Defaults to axiom_force_unity/accounts beside this checkout.
#>
param([string]$GameRoot = (Join-Path (Split-Path $PSScriptRoot) 'axiom_force_unity\accounts'))

$ErrorActionPreference = 'Stop'
$game = (Resolve-Path -LiteralPath $GameRoot).Path
docker compose --project-directory $game up -d --build --wait --wait-timeout 120 db backend
if ($LASTEXITCODE -ne 0) { throw 'The accounts stack did not become healthy.' }

docker compose --project-directory $PSScriptRoot up -d --build --wait --wait-timeout 120 website
if ($LASTEXITCODE -ne 0) { throw 'The shared website did not become healthy.' }
