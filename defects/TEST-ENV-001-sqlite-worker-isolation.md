# TEST-ENV-001 — Playwright workers used different SQLite databases

- **Severity:** Medium
- **Priority:** P2
- **Status:** Closed; shared test database verified
- **Classification:** Test-environment / database-isolation defect
- **Environment:** Playwright workers and the local Express test server

## Expected and actual behavior

- **Expected:** API-created orders are visible to database-layer tests and cross-layer UI checks.
- **Actual before fix:** the app server and a Playwright worker could resolve different temporary SQLite paths, so a query from one process did not necessarily observe the other process's order.

## Cause and fix

The test database path was not held constant across the server and worker processes. Playwright now supplies one run-scoped `DB_PATH`; global setup starts the app against that same file, and database/UI checks import the application database using the inherited path. The run-scoped database is disposable.

## Evidence

- `playwright.config.ts` and `tests/global-setup.ts` configure the shared path and server lifecycle.
- `tests/db/queries.spec.ts` checks an API-created order against persisted item lines.
- `tests/ui/journeys.spec.ts` checks a browser-created order against the SQLite row and admin API result.
- Current suite and CI evidence is linked from `docs/QUALITY-REPORT.md`.
