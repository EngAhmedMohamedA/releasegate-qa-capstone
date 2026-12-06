# Recorded technical defense guide (8–10 minutes)

This guide is tied to the current synthetic practice storefront. Record the final defense in your own voice while showing the actual app and repository. Explain only evidence you understand and have checked. Do not imply that the deterministic assistant is a live model or that the synthetic target has written course approval when no approval artifact is present.

## Before recording

1. Start from a clean checkout and run `npm ci`, `npx playwright install chromium`, `npx tsc --noEmit`, `npm test`, and `npm run eval:llm`.
2. Keep the terminal, app, test design, quality report, and CI run ready to show. Use the latest successful run linked from the GitHub Actions page.
3. Confirm current counts in this guide against the terminal output after the final test run. Avoid showing personal account details or credentials.

## Timed walkthrough and suggested explanation

### 0:00–1:00 — Scope and target

Show the storefront and README. Explain that this is a small local practice storefront with synthetic products, customer/admin demo roles, order creation, SQLite, and an assistant endpoint. The supplied ZIP included course datasets but no application starter. The assignment brief required confirmation of the target app. No written approval artifact for this self-built target is included in the repository, so the target approval remains a course sign-off gap. This is not a claim that the app is the official AMIT target.

### 1:00–2:00 — Risks and test design

Show `docs/STRATEGY.md` and `docs/test-design.md`. Explain why admin-order disclosure, order arithmetic/persistence, missing authentication, and assistant input safety have higher priority. Point to the order decision table, state transitions, and error-guessing cases. For order quantities, zero and 21 are invalid while the valid boundaries 1 and 20 are explicitly checked. Assistant input length 1000 is accepted and 1001 rejected.

### 2:00–4:00 — Real UI and authorization journey

Open the local storefront. Sign in as customer, place the sample coffee order, and show the order confirmation. Explain that the UI test correlates the browser's successful order response to the database row and persisted item line, then checks the same order through the admin API. Show the customer role hiding the admin action and the endpoint returning 403; the admin journey signs in explicitly and loads the order. The role tokens are synthetic demo fixtures, not production authentication.

### 4:00–5:00 — API and SQL evidence

Show the API tests and `tests/db/queries.spec.ts`. Explain the invariant query: `LEFT JOIN` retains an order even if it has no item rows; `COALESCE(SUM(...), 0)` turns the missing sum into zero; `HAVING stored_total <> calculated_total` returns only mismatches. With no order-items rows, a valid order appears with calculated total zero, so a positive stored total is flagged. The API-created order test asserts an empty mismatch result and checks persisted owner, amount, and status.

### 5:00–6:00 — Assistant and its limits

Show `/api/assistant` or its source. State clearly that this responder is deterministic rule matching, not an LLM. The 15 Promptfoo cases check the fixed responses only; they are not evidence of live model quality or prompt-injection resistance in a model-backed system. Show the prompt extraction/refusal and 1000/1001 input-boundary checks.

### 6:00–7:00 — Fault detection and CI

Show `docs/seeded-faults.md` and the fault-validation output. Explain that UI display, API total, database total, and customer authorization faults each target an assertion and should make it fail; after the flag is cleared the suite passes again. Show the latest GitHub Actions run and explain which jobs completed. Avoid saying a check passed unless its run output is visible.

### 7:00–8:00 — Accessibility and non-functional evidence

Show the two axe scans and genuine Playwright screenshots. Say that automated accessibility checks do not replace manual keyboard or screen-reader testing. Show the k6 smoke and describe its small scope (2 virtual users for 10 seconds), not as capacity evidence. Show the passive ZAP baseline and the SEC-001 record: the explicit 404 handler retains the required CSP directives. This is not a penetration test.

### 8:00–9:00 — Limitations and recommendation

Show `docs/LIMITATIONS.md` and the quality report. The product recommendation is NO-GO for production because authentication is synthetic, customer order ownership/history is not implemented, commercial checkout rules are absent, no live model is evaluated, and production security/load/recovery were not tested. A course target approval would address only the target-selection question; it would not make the product production-ready. Ask the instructor to confirm the target and AI feature expectation before treating this practice evidence as course sign-off.

### 9:00–10:00 — Reproduction and close

Show README commands and the public repository. Summarize the latest exact test totals and CI status from the final run. Close by naming what remains outside the evidence: written target approval, this recorded defense artifact, customer ownership behavior, a live model if required, and production-like operational checks.

## Short technical answers for likely questions

- **Which SQLite database do the DB tests read?** The Playwright worker inherits the run-scoped `DB_PATH` configured in `playwright.config.ts`, matching the app started by global setup. If it were unset, app and worker could independently use different defaults and the SQL query might not see the API-created order.
- **Why use `LEFT JOIN`, `COALESCE`, and `HAVING`?** Keep orders with missing lines in scope, treat a missing sum as zero, and return only stored/calculated total mismatches. An order with no lines yields calculated total zero and is flagged when its stored total is nonzero.
- **Why target the customer UI and API separately?** Hidden UI controls are usability evidence; the direct request proves the server also enforces the role boundary.
- **What does the seeded auth fault do?** With `SEED_FAULT=auth`, it lets a customer token through the admin-order role check. The API authorization test and UI-originated denial assertion should fail; the bypass is disabled when the flag is unset.
- **What evidence would most change the production recommendation?** A production-representative identity/ownership design and security evidence would address major privacy risks; a passing classroom test suite alone cannot establish production readiness.
