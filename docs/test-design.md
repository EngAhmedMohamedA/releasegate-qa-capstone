# Test design inventory

Each condition maps to an executable check. Execution results and known gaps are recorded in `docs/QUALITY-REPORT.md` and `docs/traceability.md`.

## Decision table: order creation

| Rule | Authenticated | Role | Item payload | Product exists | Expected outcome | Evidence |
|---|---|---|---|---|---|---|
| O-1 | No | None/invalid | Valid | Yes | 401; authentication error | API-01/02 |
| O-2 | Yes | Customer | Valid | Yes | 201; calculated order is returned and persisted | API-03, DB-04, UI-02 |
| O-3 | Yes | Customer | Invalid shape or quantity | Any | 400; invalid-items error; no successful order response | API-07–14, API-16 |
| O-4 | Yes | Customer | Valid | No | 400; unknown-product error | API-15 |

## Decision table: admin order-list access

| Rule | Authenticated | Role | Expected outcome | Evidence |
|---|---|---|---|---|
| A-1 | No | None | 401; no order list returned | API-05, UI-04 |
| A-2 | Yes | Customer | 403; no order list returned | API-04, UI-04 |
| A-3 | Yes | Admin | 200; typed order rows returned | API-06, UI-03 |

## State-transition model

| Current state | Action / condition | Next state | Expected observable result | Evidence |
|---|---|---|---|---|
| Signed out | Select customer and sign in | Customer signed in | Customer session status appears; admin panel stays hidden | UI-01, UI-04 |
| Customer signed in | Place valid sample order | Customer signed in with placed order | 201 response, confirmation, and one persisted order-item line | API-03, DB-04, UI-01/02 |
| Customer signed in | Change role to admin and sign in | Admin signed in | Admin panel appears; admin can load order created in the journey | UI-03 |
| Signed out | Attempt order | Signed out | 401/authentication message; no placed-order confirmation | API-01, UI-05 |
| Any valid session | Submit invalid cart | Same session, no new placed order | 400 with exact validation error | API-07–16 |

## Test conditions

| ID | Technique | Condition and expected result | Test location |
|---|---|---|---|
| CT-01 | Contract | Health response has exact ready schema | `tests/api/endpoints.spec.ts` |
| CT-02 | Schema/type | Catalog returns exact products; IDs/prices are integers and names are strings | `tests/api/endpoints.spec.ts` |
| API-01/02 | Equivalence partition | Missing and malformed order tokens return 401 and exact error body | `tests/api/endpoints.spec.ts` |
| API-03 | Calculation + schema | Valid order returns numeric ID, exact calculated total, and placed status | `tests/api/endpoints.spec.ts` |
| API-04/05/06 | Decision table | Customer gets 403, anonymous user gets 401, admin gets typed rows | `tests/api/endpoints.spec.ts` |
| API-07–16 | Equivalence partition + invalid boundaries | Empty/non-array cart, null item, wrong/missing field types, quantities 0/21/fractional, and unknown product return exact 400 error bodies | `tests/api/endpoints.spec.ts` |
| API-17/18 | Valid boundary values | Quantity 1 and 20 are accepted with exact totals 125 and 2500 | `tests/api/endpoints.spec.ts` |
| API-19–27 | Contract, boundaries, and error guessing | Assistant intent, empty input, 1000/1001-character limits, non-string input, extraction attempts | `tests/api/endpoints.spec.ts` |
| SEC-API-01 | Error guessing / security headers | Unknown route returns exact 404 body and retains required CSP directives | `tests/api/endpoints.spec.ts` |
| DB-01 | Persistence | Inserted owner/total persist and status defaults to placed | `tests/db/queries.spec.ts` |
| DB-02 | JOIN | Inserted fixture joins to the correct product and order | `tests/db/queries.spec.ts` |
| DB-03 | GROUP BY | Grouped totals/counts include only UUID-scoped fixtures | `tests/db/queries.spec.ts` |
| DB-04 | Cross-layer invariant | API creates an order; direct SQL flags stored total when it differs from persisted item-line sum | `tests/db/queries.spec.ts` |
| UI-01 | End-to-end/state transition | Customer signs in and receives exact order confirmation | `tests/ui/journeys.spec.ts` |
| UI-02 | UI → API → DB | Browser places order; response ID/total matches SQLite row and line aggregate; admin API also returns it | `tests/ui/journeys.spec.ts` |
| UI-03 | End-to-end/state transition | Admin signs in and loads the order made in the same test | `tests/ui/journeys.spec.ts` |
| UI-04 | Authorization/error guessing | Customer cannot see admin action; browser-originated request receives exact 403 response | `tests/ui/journeys.spec.ts` |
| UI-05/06 | Negative/content contract | Signed-out order is rejected; catalog names/prices render exactly | `tests/ui/journeys.spec.ts` |
| UI-07/08 | Error guessing/security | Product query returns catalog guidance; prompt extraction is refused | `tests/ui/journeys.spec.ts` |
| UI-09–13 | Accessibility/state/security | Heading and labels, live status, and text-only rendering of markup are checked | `tests/ui/journeys.spec.ts` |
| SEED-AUTH-01 | Fault injection | Customer token bypasses the admin-role check only when `SEED_FAULT=auth`; API-04 and UI-04 must fail | `scripts/seeded-fault-validation.ps1` |
| AXE-01/02 | Accessibility | Home and order journey have zero axe violations | `tests/ui/accessibility.spec.ts` |
| EVID-01/02 | Evidence | Capture actual home and order confirmation in Chromium | `tests/ui/evidence.spec.ts` |

## Risk coverage and explicit gaps

| Risk | Priority | Coverage | Remaining limitation |
|---|---|---|---|
| Admin-order disclosure | P1 | API-04–06, UI-03/04; auth seeded fault | Role tokens are synthetic; no production session model |
| Incorrect totals/invalid quantity | P1 | API-03, API-07–18, DB-04, UI-02; DB seeded fault | Taxes, discounts, stock, concurrency, duplicate-item policy and payment are absent |
| Unauthenticated order creation | P1 | API-01/02, UI-05 | Fixed demo tokens only |
| API/database inconsistency | P1 | DB-01–04, UI-02 | Local SQLite; recovery/migrations not tested |
| Assistant prompt handling | P1 | API-19–27, UI-07/08, Promptfoo | Deterministic rules, not a live model |
| Role journey | P2 | UI-01–06 | Chromium only |
| Accessibility | P2 | AXE-01/02, UI-09–13 | Manual assistive-technology review not performed |
| Modest-load response | P3 | k6 smoke | 2 VUs for 10 seconds is not capacity evidence |
| Customer order ownership/history | GAP | Not implemented or tested; no customer order-history endpoint exists | Product owner/instructor must define ownership behavior before this can be tested |

