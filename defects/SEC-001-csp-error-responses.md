# SEC-001 — CSP directives absent from static error routes

- **Status:** Open, low-risk hardening item
- **Environment:** Local synthetic practice app, Docker Compose, ZAP baseline dated 2026-12-06
- **Affected paths:** `/robots.txt` and `/sitemap.xml` (both return 404)
- **Observed:** ZAP passive rule 10055 reported that the `Content-Security-Policy` header used `default-src 'none'` without the non-fallback directives `frame-ancestors`, `form-action`, and `base-uri` on these two error responses.
- **Evidence:** `docs/evidence/zap-baseline.html` and `docs/evidence/zap-baseline.json`; two alert instances. The same baseline reported 65 passing checks and zero FAIL findings.
- **Impact assessment:** These are missing static resources and return 404. No exploit was demonstrated; this is a hardening inconsistency on error responses, not proof of a vulnerability in the main storefront.
- **Suggested fix:** Set a complete policy on every response, for example add `frame-ancestors 'none'; form-action 'self'; base-uri 'self'` to the default policy, then rerun the passive baseline and verify the warning is gone.
- **Reproduction:** Run `npm run scan:local`, then inspect the ZAP report for alert `CSP: Failure to Define Directive with No Fallback`.
