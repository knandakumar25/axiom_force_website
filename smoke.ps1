<#
.SYNOPSIS
Runs the public website smoke checks against the locally running site.
.PARAMETER BaseUrl
Origin of the running site. Defaults to http://localhost:5173 (see start.ps1).
#>
param([string]$BaseUrl = 'http://localhost:5173')
$ErrorActionPreference = 'Stop'
$env:BASE_URL = $BaseUrl
Set-Location (Join-Path $PSScriptRoot 'playwright')
npx playwright test smoke.spec.cjs --workers=1
exit $LASTEXITCODE
