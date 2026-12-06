$ErrorActionPreference = 'Stop'
Set-Location (Join-Path $PSScriptRoot '..')
$evidence = Join-Path (Get-Location) 'docs\evidence\seeded-faults.txt'
New-Item -ItemType Directory -Force (Split-Path $evidence) | Out-Null
'Seeded-fault exercise: each controlled fault should make its matching check fail; the final clean run should pass.' | Set-Content -Encoding utf8 $evidence
$checks = @(
  @{ Fault='ui'; Test='catalog renders products and prices' },
  @{ Fault='api'; Test='valid customer order returns calculated total' },
  @{ Fault='db'; Test='an order is visible through the admin query after API creation' }
)
foreach ($check in $checks) {
  $env:SEED_FAULT = $check.Fault
  "`n--- Fault: $($check.Fault); expected failing check: $($check.Test) ---" | Tee-Object -Append $evidence
  npm test -- --grep $check.Test 2>&1 | Tee-Object -Append $evidence
  $code = $LASTEXITCODE
  if ($code -eq 0) { throw "Seeded $($check.Fault) fault was not detected." }
  "Detection confirmed: matching test exited $code (failure expected for this exercise)." | Tee-Object -Append $evidence
}
Remove-Item Env:SEED_FAULT -ErrorAction SilentlyContinue
"`n--- Restored application: full test suite ---" | Tee-Object -Append $evidence
npm test 2>&1 | Tee-Object -Append $evidence
$code = $LASTEXITCODE
if ($code -ne 0) { throw "Clean application test suite failed with $code." }
'Restoration confirmed: full suite passed with all seeded faults disabled.' | Tee-Object -Append $evidence
