# Evidence index

Artifacts here come from actual local or CI runs. The screenshots are Playwright captures of the practice app. They do not represent a student-recorded defense video.

| Artifact | Source | Status |
|---|---|---|
| `screenshots/home.png` | Playwright Chromium capture | Genuine local app page |
| `screenshots/customer-order.png` | Playwright Chromium capture | Genuine order confirmation |
| `zap-baseline.html` and `.json` | `npm run scan:local` | Actual passive baseline: 0 FAIL, 65 PASS, 3 warning categories |
| `zap-before-inline-fix.html` and `.json` | Earlier baseline before inline assets were removed | Historical comparison only |
| `k6-summary.json` | `npm run scan:local` | 20 requests, 40/40 checks passed, 0% failed, p95 6.64 ms |
| `seeded-faults.txt` | `scripts/seeded-fault-validation.ps1` | UI, API, DB faults each detected; clean restoration run passed 37 tests |
| `../llm-evals/results.json` | `npm run eval:llm` | 15 deterministic-stub checks; not a real language-model evaluation |
| GitHub Actions | Public repository workflow | [Run #3](https://github.com/EngAhmedMohamedA/releasegate-qa-capstone/actions/runs/47628290185) succeeded: 37 Playwright tests and 15 Promptfoo cases |
| `playwright-report/` | `npm test` | Ignored local output; CI uploads the report artifact |
