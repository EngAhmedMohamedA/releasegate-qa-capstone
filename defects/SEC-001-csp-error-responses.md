# SEC-001 — Default 404 responses omitted CSP directives

- **Severity:** Medium (ZAP risk rating before fix)
- **Priority:** P2
- **Status:** Closed; fix verified on 2026-12-06
- **Environment:** Local synthetic storefront, Express 5, Docker Compose, ZAP passive baseline
- **Classification:** Security misconfiguration / response-header hardening defect
- **Affected paths:** `/robots.txt` and `/sitemap.xml` when absent

## Steps to reproduce before the fix

1. Start the local app with `npm run scan:local` or `npm start`.
2. Request `/robots.txt` and `/sitemap.xml`.
3. Inspect the `Content-Security-Policy` response header or run the ZAP baseline.

## Expected and actual behavior before the fix

- **Expected:** Every response, including unknown routes, retains the configured policy with `base-uri 'self'`, `form-action 'self'`, and `frame-ancestors 'none'`.
- **Actual:** Express's default 404 handler replaced the header with `default-src 'none'`, which does not provide those three non-fallback directives. ZAP reported rule 10055 on both missing paths.

## Fix and verification

Added a final explicit JSON 404 handler after the application routes so the security-header middleware's policy remains on unknown-route responses. Added an API check for status, body, and all three directives. Evidence: `tests/api/endpoints.spec.ts` (SEC-API-01), `docs/evidence/zap-baseline.html`, and `docs/evidence/zap-baseline.json`; the baseline reported CSP rule 10055 as PASS, 0 FAIL, 66 PASS overall. Full Playwright suite passed 48/48 after the change.

The two remaining ZAP warning categories are Non-Storable Content and Modern Web Application; both are informational observations in this passive baseline. This scan is not a penetration test or production security certification.
