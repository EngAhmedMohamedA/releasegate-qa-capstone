# Product quality and release recommendation

## Scope and decision

The system under test is a synthetic local storefront used to exercise QA techniques. No application was present in the supplied dataset ZIP, and written instructor approval for this target has not been obtained. The assistant is a deterministic rule-based responder, not a live language model.

**Product recommendation: NO-GO for production release.** The passing results below support a controlled classroom demonstration of the synthetic app only. If the instructor approves this target, that approval removes a course-target blocker; it does not make the storefront production-ready. Fixed role tokens, missing customer order ownership rules, absent commercial checkout rules, no live model evaluation, and untested operational/security areas drive the production NO-GO.

## Current measured results

| Check | Result | Evidence and scope |
|---|---|---|
| Playwright full suite | 48/48 passed, latest local run on 2026-12-06 | 27 API, 4 SQL/database, and 17 UI/accessibility/screenshot checks. Includes API-created order checked by direct SQL, role actions, and 404 CSP behavior. |
| TypeScript | `npx tsc --noEmit` passed | Strict local typecheck. Added `@types/better-sqlite3`; CI now runs the same check. |
| API/UI stability | 3 consecutive API runs passed (27 each); 3 consecutive UI runs passed (17 each) | `docs/evidence/stability-runs.txt`; sequential local reruns, no retry-based pass. |
| Seeded-fault validation | 3 injected faults each failed its target check; clean restore run passed 48/48 | `docs/evidence/seeded-faults.txt`. The DB fault is caught by SQL comparing order total with persisted line totals. |
| Promptfoo | 15/15 passed, 0 failed/errors | `llm-evals/results.json`; checks the fixed local responder only, not an actual LLM. |
| Accessibility | 2 axe scans, 0 violations in each | Home page and customer order journey; no manual screen-reader or keyboard-only sign-off. |
| k6 | 20 requests, 40/40 checks, 0 failed requests; p95 6.26 ms | `docs/evidence/k6-summary.json`; 2 VUs for 10 seconds against a local container. This is a smoke check, not a load/capacity benchmark. |
| ZAP baseline | 0 FAIL, 66 PASS, 2 informational warning categories; CSP rule passes | `docs/evidence/zap-baseline.html` and `.json`; passive baseline against the local app only. Remaining informational categories: Non-Storable Content and Modern Web Application. |
| GitHub Actions | Playwright job succeeded with the 48-test suite; Promptfoo job succeeded with 15/15 | [Run #5](https://github.com/EngAhmedMohamedA/releasegate-qa-capstone/actions/runs/47667992832), commit `91adea9`. GitHub reports a non-blocking Node 20 deprecation warning for the v4 workflow actions. |
| Security defect SEC-001 | Closed and retested | Express's default 404 response replaced the full CSP with `default-src 'none'`. A final 404 handler now retains the full CSP; API assertion and latest ZAP baseline pass. See `defects/SEC-001-csp-error-responses.md`. |
| Dependency audit | 0 vulnerabilities reported | `npm audit --audit-level=high`, local dependency set as of 2026-12-06. |

Screenshots in `docs/evidence/screenshots/` are genuine Playwright captures of the local browser app. They are not a defense recording.

## Risk coverage and product impact

| Risk | Priority | Evidence | Residual product risk |
|---|---|---|---|
| R1: Customer accesses admin orders | P1 | Customer gets 403; unauthenticated request gets 401; admin UI/API journey passes | Role tokens are visible demo constants; this is not a deployable authorization system. |
| R2: Invalid order or wrong total | P1 | Schema/type/boundary validation, exact API/UI total, and DB aggregate invariant pass; seeded DB fault is caught | No taxes, discounts, inventory, duplicate-item policy, price-change concurrency, or payment flow. |
| R3: Order is created without authentication | P1 | Missing/malformed-token API checks and signed-out UI check pass | Fixed synthetic tokens do not test real login, expiry, revocation, or session security. |
| R4: API reports an order that is not correctly persisted | P1 | API creates the order; SQL checks stored order against persisted item lines; UI journey checks admin query | Single local SQLite setup; migration, recovery, and concurrent-write behavior remain untested. |
| R5: Assistant exposes restricted information or mishandles input | P1 | 15 Promptfoo cases plus API/UI boundary and refusal checks pass | Rule-based responder does not represent live LLM behavior or prompt injection exposure. |
| R6: Role journey breaks | P2 | Customer order and admin load journeys pass | Chromium only; Firefox and WebKit not run. |
| R7: Users face an accessibility barrier | P2 | Two axe scans report no violations; controls are labeled and status regions are asserted | No manual keyboard-only or assistive-technology review. |
| R8: Slow/unstable under traffic | P3 | Small k6 run meets local smoke thresholds | No representative workload, soak test, production network, or scaling evidence. |

## Defects by severity and priority

| Severity | Priority | Open | Resolved in this run | Notes |
|---|---|---:|---:|---|
| Critical | P0 | 0 | 0 | No critical defect evidenced by these scoped checks. |
| High | P1 | 0 | 0 | Does not mean high-risk product gaps are absent; see residual risks and limitations. |
| Medium | P2 | 0 | 1 | SEC-001, incomplete CSP directives on default 404 responses, fixed and verified by API test and ZAP. |
| Low / informational | P3 | 0 | 0 | ZAP's two remaining categories are informational observations, not open product defects. |

## Untested areas and release gates

- Instructor's written approval for the selected target, or confirmation of the intended target app.
- Student-recorded defense video and demonstration of the final artifacts.
- Real authentication, session security, customer-specific order history, payment and inventory workflows.
- Live model/provider evaluation if the assignment expects a model-backed assistant.
- Manual keyboard/screen-reader review, Firefox/WebKit, production-like load, authenticated DAST, and recovery/migration behavior.
- Firefox/WebKit and manual accessibility remain untested; the CI pass covers Chromium in GitHub's clean checkout only.

The student should obtain the target decision and video separately. No local pass should be described as approval or production certification.
