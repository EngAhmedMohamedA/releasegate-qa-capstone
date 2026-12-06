# Quality report — local practice build

## Scope and release decision

The system under test is a synthetic local storefront created for this capstone because the supplied dataset ZIP has no application. Written instructor approval is still required to confirm that this target is acceptable. The assistant is deterministic; its Promptfoo results are not evidence about a real language model.

**Recommendation: NO-GO for final course sign-off until the instructor approves the target, any real-model requirement is resolved, and the student records the required defense video.** This is a decision about incomplete assignment evidence, not a claim that the isolated local checks failed.

## Measured results

| Check | Result | Evidence and limits |
|---|---|---|
| Playwright | 37/37 tests passed, latest local run 7.4 seconds | Includes UI, API, SQL, axe, screenshots and UI-to-API-to-database journey. |
| API suite | 17 tests passed | Authentication, authorization, order validation/totals, and assistant input/refusal behavior. |
| Database suite | 3 tests passed | SQLite persistence, JOIN and GROUP BY checks. |
| UI/accessibility/evidence | 17 tests passed | 13 journey tests, 2 axe scans, and 2 genuine screenshots. axe reported zero violations on the two tested pages. |
| Promptfoo | 15 cases passed, 0 failed | Local deterministic stub only; not real-model evaluation. `llm-evals/results.json`. |
| Seeded faults | UI, API, and database faults each caused their targeted test to fail; clean restoration suite passed 37 tests | `docs/evidence/seeded-faults.txt`; run repeated after the cross-layer test was added. |
| npm audit | 0 vulnerabilities at high severity or above | Local dependency audit on 2026-12-06. |
| GitHub Actions | Success on functional commit `713e51c`; 37 Playwright tests and 15 Promptfoo cases passed; both artifacts uploaded | [Run #3](https://github.com/EngAhmedMohamedA/releasegate-qa-capstone/actions/runs/47628290185). |
| k6 | 20 requests; 40/40 checks passed; 0% failed requests; p95 6.64 ms | 2 VUs for 10 seconds. Small local smoke only, not a capacity benchmark. `docs/evidence/k6-summary.json`. |
| ZAP baseline | 0 FAIL, 65 PASS, 3 warning categories | Passive baseline only. CSP warning appears on `/robots.txt` and `/sitemap.xml`; two other categories are informational. See HTML and JSON reports. |

The screenshots `home.png` and `customer-order.png` are Playwright captures of the actual local app. They are test evidence, not a student-recorded defense.

## Outstanding items

- Written instructor approval for the synthetic target app.
- Confirm whether the rubric requires a live/model-backed assistant; no provider credentials were supplied.
- Student-recorded 8–10 minute defense video and its link. See `docs/defense-outline.md` for a speaking outline.
