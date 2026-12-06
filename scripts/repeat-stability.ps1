$ErrorActionPreference = 'Continue'
$PSNativeCommandUseErrorActionPreference = $false
Set-Location (Join-Path $PSScriptRoot '..')

$evidence = Join-Path (Get-Location) 'docs\evidence\stability-runs.txt'
New-Item -ItemType Directory -Force (Split-Path $evidence) | Out-Null
$utf8 = [System.Text.UTF8Encoding]::new($false)
[System.IO.File]::WriteAllText(
  $evidence,
  "Three consecutive local runs of the API and UI suites. Started: $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss K')`r`n",
  $utf8
)

function Add-Evidence([string] $text) {
  [System.IO.File]::AppendAllText($evidence, $text + "`r`n", $utf8)
  Write-Host $text
}

foreach ($suite in @('test:api', 'test:ui')) {
  foreach ($run in 1..3) {
    Add-Evidence "`n--- $suite, consecutive run $run of 3 ---"
    $output = npm run $suite 2>&1 | Out-String
    $code = $LASTEXITCODE
    Add-Evidence $output.TrimEnd()
    if ($code -ne 0) { throw "$suite run $run failed with exit code $code." }
    Add-Evidence "PASS: $suite run $run completed with exit code 0."
  }
}

'All three consecutive API runs and all three consecutive UI runs passed.' |
  ForEach-Object { Add-Evidence $_ }
