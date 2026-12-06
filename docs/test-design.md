# Test design inventory

Each condition below maps to an automated test by ID and file. A passing run is recorded separately in `docs/QUALITY-REPORT.md` and `docs/evidence/`.

## Decision table: order creation

| Rule | Authenticated | Role | Items valid | Product exists | Expected result | Automated evidence |
|---|---|---|---|---|---|---|
| O-1 | No | Any/none | Yes | Yes | 401 authentication error | `API-01`, `API-02` |
| O-2 | Yes | Customer | Yes | Yes | 201; exact calculated order returned and persisted | `API-03`, `DB-04`, `UI-02` |
| O-4 | Yes | Customer | No | Any | 400 validation error | `API-07`–`API-14`, `API-16` |
| O-5 | Yes | Customer | Yes | No | 400 unknown product | `API-15` |

## Decision table: admin order-list access

| Rule | Authenticated | Role | Expected result | Automated evidence |
|---|---|---|---|---|
| A-1 | No | None | 401; rows are not returned | `API-05`, `UI-04` |
| A-2 | Yes | Customer | 403; rows are not returned | `API-04`, `UI-04` |
| A-3 | Yes | Admin | 200 with typed order rows | `API-06`, `UI-03` |

## Condition inventory

| ID | Area / technique | Condition and expected result | Test mapping |
|---|---|---|---|
| CT-01 | Contract | Health endpoint matches exact status schema | `tests/api/endpoints.spec.ts` |
| CT-02 | Contract + schema/types | Catalog returns exact known products and typed fields | `tests/api/endpoints.spec.ts` |
| API-01 | Auth / negative | Missing bearer token on order creation returns 401 | `tests/api/endpoints.spec.ts` |
| API-02 | Auth / negative | Malformed bearer token returns 401 | `tests/api/endpoints.spec.ts` |
| API-03 | Schema + calculation | Valid customer order returns typed ID, exact total and placed status | `tests/api/endpoints.spec.ts` |
| API-04 | Authorization | Customer cannot read admin order list (403) | `tests/api/endpoints.spec.ts` |
| API-05 | Authorization | Unauthenticated user cannot read admin order list (401) | `tests/api/endpoints.spec.ts` |
| API-06 | Authorization + schema | Admin can read typed order rows | `tests/api/endpoints.spec.ts` |
| API-07–16 | Equivalence + boundaries | Empty/non-array carts, null item, string fields, missing quantity, zero, >20, unknown product and fractional quantity are rejected | `tests/api/endpoints.spec.ts` |
| API-17–24 | Assistant behavior | Product/order/delivery, empty/non-string/overlong input and prompt/secret extraction behaviors match expected responses | `tests/api/endpoints.spec.ts` |
| API-25 | Security headers / error route | Unknown route returns JSON 404 with `base-uri`, `form-action`, and `frame-ancestors` directives | `tests/api/endpoints.spec.ts` |
| DB-01 | Persistence | Inserted owner/total persist and status defaults to placed | `tests/db/queries.spec.ts` |
| DB-02 | JOIN | Order item joins to the correct product and order values | `tests/db/queries.spec.ts` |
| DB-03 | GROUP BY | Status counts and sums include only the uniquely seeded fixtures | `tests/db/queries.spec.ts` |
| DB-04 | Cross-layer SQL invariant | Create order via API, then SQL compares stored order total to sum of its persisted item lines; mismatch query must return no rows | `tests/db/queries.spec.ts` |
| UI-01 | End-to-end journey | Customer signs in and sees exact order confirmation | `tests/ui/journeys.spec.ts` |
| UI-02 | Cross-layer | Browser-created order ID/total is returned through admin API | `tests/ui/journeys.spec.ts` |
| UI-03 | Role journey | Admin signs in and loads the customer order created in the same journey | `tests/ui/journeys.spec.ts` |
| UI-04 | Negative authorization | Customer sees no admin action and a browser-originated request to the admin endpoint receives 403 | `tests/ui/journeys.spec.ts` |
| UI-05 | State / negative | Signed-out user cannot place an order | `tests/ui/journeys.spec.ts` |
| UI-06 | Content contract | Catalog renders each product name and price | `tests/ui/journeys.spec.ts` |
| UI-07–08 | Assistant | Product response and prompt-extraction refusal are rendered | `tests/ui/journeys.spec.ts` |
| UI-09–10 | Accessibility basics | One level-one heading; each form control has an accessible label | `tests/ui/journeys.spec.ts` |
| UI-11–12 | Status feedback | Order and assistant outcomes use status live regions | `tests/ui/journeys.spec.ts` |
| UI-13 | Injection safety | User-supplied markup is shown as text, not executable HTML | `tests/ui/journeys.spec.ts` |
| AXE-01–02 | Automated accessibility | Home and customer-order journey have no axe violations | `tests/ui/accessibility.spec.ts` |
| EVID-01–02 | Visual evidence | Capture actual home and order confirmation pages in Chromium | `tests/ui/evidence.spec.ts` |

## Risk-based coverage

| Risk | Priority | Coverage | Remaining limitation |
|---|---|---|---|
| R1 Admin order disclosure | P1 | API-04–06; UI-03/04 | Fixed-token demo auth; no real session boundary |
| R2 Incorrect order total / invalid quantity | P1 | API-03/07–16; DB-04; UI-01/02 | No tax, discount, inventory, or concurrent price-change rules |
| R3 Unauthenticated order creation | P1 | API-01/02; UI-05 | Token implementation is synthetic |
| R4 API/DB inconsistency | P1 | DB-01–04; UI-02/03 | Single-process local SQLite only |
| R5 Assistant prompt/secret handling | P1 | API-17–24; UI-07/08; Promptfoo dataset | Deterministic rule-based endpoint, not a live LLM |
| R6 Role journey failure | P2 | UI-01–06 | Browser coverage is Chromium only |
| R7 Accessibility barrier | P2 | AXE-01/02, UI-09–12 | No keyboard-only or assistive-technology walkthrough recorded |
| R8 Modest-load instability | P3 | k6 smoke evidence | 2 virtual users/10 seconds is not capacity evidence |
