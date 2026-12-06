# Requirement traceability

Status is maintained against current local tests; exact measured results are in `docs/QUALITY-REPORT.md`.

| Requirement / risk | Design IDs | Implementation / test evidence | Current coverage status |
|---|---|---|---|
| Product catalog contract (R2) | CT-02; UI-06 | `src/server.ts`, `tests/api/endpoints.spec.ts`, `tests/ui/journeys.spec.ts` | Automated API schema/types and UI names/prices |
| Health contract | CT-01 | `src/server.ts`, `tests/api/endpoints.spec.ts` | Exact response schema asserted |
| Order authentication (R3) | O-1, API-01/02, UI-05 | `src/server.ts`, API and UI suites | Missing/malformed tokens rejected; signed-out UI order rejected |
| Admin authorization (R1) | A-1–A-3, API-04–06, UI-03/04 | `src/server.ts`, `public/app.js`, API and UI suites | API returns 401/403 by auth state; UI hides admin panel from customer and tests admin order load |
| Order validation (R2) | O-4/O-5, API-07–16 | `tests/api/endpoints.spec.ts` | Empty, non-array, null item, bad field types, bounds, fractional and unknown product cases |
| Order response and arithmetic (R2) | O-2/O-3, API-03, UI-01 | API and UI suites | Exact status, ID type, and sample total asserted |
| Stored order consistency (R4) | DB-01–04, UI-02/03 | `tests/db/queries.spec.ts`; shared file-backed test DB | API creates order; direct SQL checks stored order total against item-line sum; UI checks order through admin API |
| Assistant behavior and input safety (R5) | API-17–24, UI-07/08/13 | `src/server.ts`, API/UI suites, `llm-evals/promptfooconfig.yaml` | Deterministic local behavior only; not evidence for a live model |
| Accessibility smoke (R7) | AXE-01/02, UI-09–12 | `tests/ui/accessibility.spec.ts`, journey suite | Automated axe and accessible status/label checks; manual assistive-tech review not done |
| Seeded fault sensitivity | Fault checks | `scripts/seeded-fault-validation.ps1`, `docs/evidence/seeded-faults.txt` | Three injected faults must fail their targeted tests; clean full suite must pass |
| Repeatability | Stability checks | `scripts/repeat-stability.ps1`, `docs/evidence/stability-runs.txt` | Three sequential API and three sequential UI runs; results recorded after execution |
| Error-route security headers | API-25; SEC-001 | `tests/api/endpoints.spec.ts`, current ZAP reports | 404 response retains all required CSP directives; passive rule passes |
| Load / passive security | R8 and security scope | k6 and ZAP evidence under `docs/evidence/` | Local smoke/passive baseline only, no production assurance |
| CI reproducibility | CI pipeline | `.github/workflows/tests.yml` | Clean GitHub checkout runs Playwright and Promptfoo; latest run linked in quality report after push |
