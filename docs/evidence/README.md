# Evidence index

These are artifacts from local or CI executions. Browser images are real Playwright captures of the local storefront, not a recorded defense.

| Artifact | Source | Result / scope |
|---|---|---|
| `screenshots/home.png`, `screenshots/customer-order.png` | Playwright Chromium evidence tests | Genuine local home and customer-order pages |
| `stability-runs.txt` | `npm run test:stability` | Three sequential API runs (30 tests each) and three sequential UI runs (17 tests each), all passed |
| `seeded-faults.txt` | `scripts/seeded-fault-validation.ps1` | UI, API, stored-total, and authorization faults each detected; restored suite passed 51 tests |
| `zap-baseline.html`, `zap-baseline.json` | `npm run scan:local` | Current passive baseline: 0 FAIL, 66 PASS; CSP rule passes; 2 informational categories remain |
| `zap-before-inline-fix.html`, `zap-before-inline-fix.json` | Earlier baseline before inline assets were removed | Historical comparison only |
| `k6-summary.json` | `npm run scan:local` | Current smoke: 20 requests, 40/40 checks, no failed requests, p95 6.26 ms, 2 VUs for 10 seconds |
| `../llm-evals/results.json` | `npm run eval:llm` | 15 fixed-responder checks; not a live-model evaluation |
| GitHub Actions | Public repository workflow | [Workflow history](https://github.com/EngAhmedMohamedA/releasegate-qa-capstone/actions); verify the latest run for the submitted revision |
