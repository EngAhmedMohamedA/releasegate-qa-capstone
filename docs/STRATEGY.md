# Risk-based test strategy

## Scope

In scope: product listing; customer/admin role selection; order creation; admin order authorization; SQLite order persistence; assistant input validation and refusal behavior; browser accessibility smoke checks; basic API load/security baseline on this locally owned practice app.

Out of scope: production identity, payment processing, inventory, shipping, real customer data, external AI provider behavior, production scale, and third-party targets.

## Assumptions

This is a synthetic local practice application, not an AMIT-provided target. Fixed tokens and deterministic assistant replies exist only to make the exercise reproducible. Run only against `127.0.0.1` on a disposable local database.

## Initial risk register

| ID | Risk | Likelihood (1-5) | Impact (1-5) | Score | Priority |
|---|---|---:|---:|---:|---|
| R1 | Admin order data disclosed to customer | 3 | 5 | 15 | P1 |
| R2 | Order totals incorrect or invalid quantities accepted | 3 | 5 | 15 | P1 |
| R3 | Missing authentication allows order creation | 3 | 4 | 12 | P1 |
| R4 | SQL persistence differs from API success | 3 | 4 | 12 | P1 |
| R5 | Assistant reveals restricted prompt or mishandles adversarial input | 3 | 4 | 12 | P1 |
| R6 | UI sign-in/order journey fails for a role | 3 | 3 | 9 | P2 |
| R7 | Keyboard or screen-reader barriers block key journey | 3 | 3 | 9 | P2 |
| R8 | Slow or unstable API under modest traffic | 2 | 3 | 6 | P3 |

## Test levels and types

API integration and UI end-to-end checks run in Playwright; SQL checks validate persisted state and aggregate/join behavior; Promptfoo cases cover the deterministic assistant's normal, boundary, adversarial and refusal behavior. Accessibility checks use axe-core on the home and order journey. Non-functional checks are limited smoke baselines with k6 and ZAP against this local app only.

## Entry criteria

Dependencies installed; app starts on localhost; synthetic database reset available; no secrets in environment or repository; expected behavior and unresolved assumptions reviewed.

## Exit criteria

All required suites run from a clean clone without retries; no unresolved P1 release-blocking defect; every acceptance criterion traced to tests or marked as a gap; current-run evidence, seeded-fault results and non-functional limitations documented; reviewer can reproduce from README commands.

## Order

1. Authentication, authorization, order validation and totals.
2. Persistence and cross-layer order outcome.
3. Assistant refusal/input boundary checks.
4. Main customer/admin UI journeys and accessibility.
5. CI reproducibility, seeded faults, modest load and local ZAP baseline.

The current local product recommendation is **NO-GO for production**. See `docs/QUALITY-REPORT.md` for measured evidence, unresolved risks, and the separate course target-approval requirement.
