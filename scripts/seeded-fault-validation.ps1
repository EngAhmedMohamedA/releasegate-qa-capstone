$ErrorActionPreference = 'Continue'
$PSNativeCommandUseErrorActionPreference = $false
Set-Location (Join-Path $PSScriptRoot '..')
$evidence = Join-Path (Get-Location) 'docs\evidence\seeded-faults.txt'
New-Item -ItemType Directory -Force (Split-Path $evidence) | Out-Null
$utf8 = [System.Text.UTF8Encoding]::new($false)
[System.IO.File]::WriteAllText($evidence, "Seeded-fault exercise: each controlled fault should make its matching check fail; the final clean run should pass.`r`n", $utf8)
function Add-Evidence([string] $text) {
  [System.IO.File]::AppendAllText($evidence, $text + "`r`n", $utf8)
  Write-Host $text
}
$checks = @(
  @{ Fault='ui'; Test='catalog shows all product names and prices before sign-in' },
  @{ Fault='api'; Test='valid customer order returns its calculated response schema' },
  @{ Fault='db'; Test='API-created order total matches its persisted order-item lines' },
  @{ Fault='auth'; Test='customer cannot read admin orders' }
)
foreach ($check in $checks) {
  $env:SEED_FAULT = $check.Fault
  Add-Evidence "`n--- Fault: $($check.Fault); expected failing check: $($check.Test) ---"
  $output = npm test -- --grep $check.Test 2>&1 | Out-String
  $code = $LASTEXITCODE
  Add-Evidence $output.TrimEnd()
  if ($code -eq 0) { throw "Seeded $($check.Fault) fault was not detected." }
  Add-Evidence "Detection confirmed: matching test exited $code (failure expected for this exercise)."
}
Remove-Item Env:SEED_FAULT -ErrorAction SilentlyContinue
Add-Evidence "`n--- Restored application: full test suite ---"
$output = npm test 2>&1 | Out-String
$code = $LASTEXITCODE
Add-Evidence $output.TrimEnd()
if ($code -ne 0) { throw "Clean application test suite failed with $code." }
Add-Evidence 'Restoration confirmed: full suite passed with all seeded faults disabled.'
