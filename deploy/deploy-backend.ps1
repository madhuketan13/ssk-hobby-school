<#
.SYNOPSIS
  Provisions the prerequisites and deploys the Spring Boot API to Cloud Run.

.DESCRIPTION
  Safe to re-run: every step checks whether its resource already exists.
  Creates, if missing: required APIs, a runtime service account, the application
  database and MySQL user, Secret Manager secrets, and an Artifact Registry repository.
  Secrets are generated locally and never printed or written to disk beyond a
  short-lived temp file that is deleted immediately.
#>
[CmdletBinding()]
param(
    [string]$ProjectId = 'project-e94d0bfd-dc5f-4b52-86b',
    [string]$Region = 'asia-south1',
    [string]$SqlInstance = 'ssk-hobby-school-db',
    [string]$ServiceName = 'ssk-api',
    [string]$DatabaseName = 'ssk_school',
    [string]$DatabaseUser = 'ssk_app',
    [int]$MinInstances = 0,
    [int]$MaxInstances = 2,
    [switch]$Yes
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

$DbPasswordSecret = 'ssk-db-password'
$JwtSecret = 'ssk-jwt-secret'
$AdminPasswordSecret = 'ssk-admin-password'
$RuntimeAccountName = 'ssk-api-runtime'
$RuntimeAccount = "$RuntimeAccountName@$ProjectId.iam.gserviceaccount.com"
$BackendDir = Join-Path (Split-Path -Parent $PSScriptRoot) 'backend'

function Invoke-Gcloud {
    param([string]$Step, [Parameter(ValueFromRemainingArguments = $true)][string[]]$GcloudArgs)
    & gcloud.cmd @GcloudArgs
    if ($LASTEXITCODE -ne 0) { throw "Step failed: $Step (gcloud exit code $LASTEXITCODE)" }
}

function Get-GcloudValue {
    param([Parameter(ValueFromRemainingArguments = $true)][string[]]$GcloudArgs)
    $ErrorActionPreference = 'Continue' # Windows PowerShell 5.1 turns redirected stderr into terminating errors
    $output = & gcloud.cmd @GcloudArgs 2>$null
    if ($LASTEXITCODE -ne 0) { return $null }
    return ($output | Out-String).Trim()
}

function Test-GcloudResource {
    param([Parameter(ValueFromRemainingArguments = $true)][string[]]$GcloudArgs)
    $ErrorActionPreference = 'Continue'
    & gcloud.cmd @GcloudArgs *> $null
    return ($LASTEXITCODE -eq 0)
}

function New-RandomBytes([int]$Count) {
    $bytes = New-Object byte[] $Count
    $rng = [Security.Cryptography.RandomNumberGenerator]::Create()
    try { $rng.GetBytes($bytes) } finally { $rng.Dispose() }
    return , $bytes
}

function New-RandomPassword([int]$Length = 32) {
    # Cloud SQL's password policy requires lower, upper, digit and a symbol. The symbols are
    # limited to characters that are safe in cmd.exe/gcloud.cmd arguments and in env vars.
    $alphabet = [char[]]'abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789-_.'
    $limit = 256 - (256 % $alphabet.Length) # rejection sampling avoids modulo bias
    while ($true) {
        $result = New-Object System.Text.StringBuilder
        while ($result.Length -lt $Length) {
            foreach ($b in (New-RandomBytes 64)) {
                if ($b -lt $limit -and $result.Length -lt $Length) { [void]$result.Append($alphabet[$b % $alphabet.Length]) }
            }
        }
        $candidate = $result.ToString()
        if (($candidate -cmatch '[a-z]') -and ($candidate -cmatch '[A-Z]') -and ($candidate -match '[0-9]') -and ($candidate -match '[-_.]')) {
            return $candidate
        }
    }
}

function New-SecretVersion([string]$Name, [string]$Value) {
    $file = [IO.Path]::GetTempFileName()
    try {
        # No trailing newline: it would become part of the secret.
        [IO.File]::WriteAllText($file, $Value, (New-Object Text.UTF8Encoding($false)))
        if (Test-GcloudResource secrets describe $Name "--project=$ProjectId") {
            Invoke-Gcloud "Add version to $Name" secrets versions add $Name "--project=$ProjectId" "--data-file=$file"
        }
        else {
            Invoke-Gcloud "Create secret $Name" secrets create $Name "--project=$ProjectId" `
                --replication-policy=user-managed "--locations=$Region" "--data-file=$file"
        }
    }
    finally { Remove-Item -LiteralPath $file -Force -ErrorAction SilentlyContinue }
}

if (-not (Get-Command gcloud.cmd -ErrorAction SilentlyContinue)) { throw 'Google Cloud CLI (gcloud) was not found.' }
if (-not (Test-Path (Join-Path $BackendDir 'Dockerfile'))) { throw "Backend Dockerfile not found in $BackendDir" }

$account = Get-GcloudValue config get-value account
if (-not $account) { throw 'No active gcloud account. Run: gcloud auth login' }
if ((Get-GcloudValue billing projects describe $ProjectId '--format=value(billingEnabled)') -ne 'True') {
    throw "Billing is not enabled for $ProjectId."
}
$connectionName = Get-GcloudValue sql instances describe $SqlInstance "--project=$ProjectId" '--format=value(connectionName)'
if (-not $connectionName) { throw "Cloud SQL instance '$SqlInstance' was not found in $ProjectId." }

Write-Host "Signed in as : $account"
Write-Host "Project      : $ProjectId"
Write-Host "Region       : $Region"
Write-Host "Cloud SQL    : $connectionName"
Write-Host "Cloud Run    : $ServiceName (min $MinInstances / max $MaxInstances instances)"
if (-not $Yes) {
    if ((Read-Host 'Create/update the resources above and deploy? (y/N)') -notmatch '^(y|yes)$') { return }
}

Write-Host "`n[1/7] Enabling APIs"
Invoke-Gcloud 'Enable APIs' services enable run.googleapis.com cloudbuild.googleapis.com artifactregistry.googleapis.com `
    secretmanager.googleapis.com sqladmin.googleapis.com "--project=$ProjectId"

Write-Host "`n[2/7] Service accounts and permissions"
if (-not (Test-GcloudResource iam service-accounts describe $RuntimeAccount "--project=$ProjectId")) {
    Invoke-Gcloud 'Create runtime service account' iam service-accounts create $RuntimeAccountName `
        '--display-name=SSK API runtime' "--project=$ProjectId"
}
Invoke-Gcloud 'Grant Cloud SQL client' projects add-iam-policy-binding $ProjectId `
    "--member=serviceAccount:$RuntimeAccount" --role=roles/cloudsql.client --condition=None --format=none

# Source deployments build as the Compute Engine default service account, which needs Cloud Run Builder.
$projectNumber = Get-GcloudValue projects describe $ProjectId '--format=value(projectNumber)'
$buildAccount = "$projectNumber-compute@developer.gserviceaccount.com"
$hasBuilder = Get-GcloudValue projects get-iam-policy $ProjectId '--flatten=bindings[].members' `
    "--filter=bindings.role=roles/run.builder AND bindings.members=serviceAccount:$buildAccount" '--format=value(bindings.role)'
if (-not $hasBuilder) {
    Invoke-Gcloud 'Grant Cloud Run Builder' projects add-iam-policy-binding $ProjectId `
        "--member=serviceAccount:$buildAccount" --role=roles/run.builder --condition=None --format=none
    Write-Host 'Waiting 90 seconds for the new build permission to propagate...'
    Start-Sleep -Seconds 90
}

Write-Host "`n[3/7] Database"
if (-not (Test-GcloudResource sql databases describe $DatabaseName "--instance=$SqlInstance" "--project=$ProjectId")) {
    Invoke-Gcloud 'Create database' sql databases create $DatabaseName "--instance=$SqlInstance" `
        "--project=$ProjectId" --charset=utf8mb4 --collation=utf8mb4_unicode_ci
}

Write-Host "`n[4/7] Secrets and application database user"
$userExists = [bool](Get-GcloudValue sql users list "--instance=$SqlInstance" "--project=$ProjectId" `
    "--filter=name=$DatabaseUser" '--format=value(name)')
# The database password only ever lives in Secret Manager. If either side is missing, issue a
# fresh password and apply it to both, so an earlier partial run can never leave them out of sync.
if (-not ($userExists -and (Test-GcloudResource secrets describe $DbPasswordSecret "--project=$ProjectId"))) {
    $dbPassword = New-RandomPassword 32
    if ($userExists) {
        Invoke-Gcloud 'Reset database user password' sql users set-password $DatabaseUser "--instance=$SqlInstance" `
            "--project=$ProjectId" "--password=$dbPassword"
    }
    else {
        Invoke-Gcloud 'Create database user' sql users create $DatabaseUser "--instance=$SqlInstance" `
            "--project=$ProjectId" "--password=$dbPassword"
    }
    New-SecretVersion $DbPasswordSecret $dbPassword
    $dbPassword = $null
}
if (-not (Test-GcloudResource secrets describe $JwtSecret "--project=$ProjectId")) {
    New-SecretVersion $JwtSecret ([Convert]::ToBase64String((New-RandomBytes 32)))
}
if (-not (Test-GcloudResource secrets describe $AdminPasswordSecret "--project=$ProjectId")) {
    $secure = Read-Host 'Choose the admin password for admin@ssk.com (at least 12 characters)' -AsSecureString
    $adminPassword = (New-Object Net.NetworkCredential('', $secure)).Password
    if ($adminPassword.Length -lt 12) { throw 'The admin password must contain at least 12 characters.' }
    New-SecretVersion $AdminPasswordSecret $adminPassword
}
foreach ($name in $DbPasswordSecret, $JwtSecret, $AdminPasswordSecret) {
    Invoke-Gcloud "Allow runtime to read $name" secrets add-iam-policy-binding $name "--project=$ProjectId" `
        "--member=serviceAccount:$RuntimeAccount" --role=roles/secretmanager.secretAccessor --format=none
}

Write-Host "`n[5/7] Artifact Registry"
if (-not (Test-GcloudResource artifacts repositories describe cloud-run-source-deploy "--location=$Region" "--project=$ProjectId")) {
    Invoke-Gcloud 'Create container repository' artifacts repositories create cloud-run-source-deploy `
        --repository-format=docker "--location=$Region" "--project=$ProjectId"
}

Write-Host "`n[6/7] Building and deploying (the build runs the backend tests; expect several minutes)"
$envVars = "CLOUD_SQL_INSTANCE=$connectionName,DB_NAME=$DatabaseName,DB_USERNAME=$DatabaseUser"
$secrets = "DB_PASSWORD=${DbPasswordSecret}:latest,JWT_SECRET=${JwtSecret}:latest,ADMIN_PASSWORD=${AdminPasswordSecret}:latest"
Invoke-Gcloud 'Deploy Cloud Run service' run deploy $ServiceName "--project=$ProjectId" "--region=$Region" `
    "--source=$BackendDir" "--service-account=$RuntimeAccount" --allow-unauthenticated `
    --cpu=1 --memory=1Gi --cpu-boost "--min-instances=$MinInstances" "--max-instances=$MaxInstances" `
    --concurrency=40 --timeout=60 "--set-env-vars=$envVars" "--set-secrets=$secrets"

Write-Host "`n[7/7] Smoke test"
$url = Get-GcloudValue run services describe $ServiceName "--project=$ProjectId" "--region=$Region" '--format=value(status.url)'
$response = Invoke-RestMethod -Uri "$url/api/courses" -TimeoutSec 120
$count = @($response.data).Count
if ($count -lt 6) { throw "Expected six courses from $url/api/courses but received $count." }
Write-Host "API is live: $url ($count courses served from Cloud SQL)"
