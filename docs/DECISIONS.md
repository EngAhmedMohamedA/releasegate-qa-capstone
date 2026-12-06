# Decisions

## D-01: Use a synthetic local storefront only as a provisional test target
- Context: The dataset ZIP contains `ai-log.csv`, `sample-jd.txt`, and a README, but no application code. The assignment brief requires confirming the target system with the instructor.
- Options: wait for the instructor-provided app; use a public demo; build a small synthetic practice storefront.
- Trade-off: the local app makes the test approach executable and repeatable, but its product behavior may differ from the intended target.
- Decision: use the synthetic app for QA practice and keep the course target approval unresolved. Do not treat the results as final target-app evidence without written approval.
- Evidence: ZIP inventory in the project materials lists `ai-log.csv`, `sample-jd.txt`, and README only; repository target and approval limitations are recorded in `README.md` and `docs/LIMITATIONS.md`.

## D-02: Use deterministic assistant behavior until the expected model is clarified
- Context: no provider/model credentials or approved model configuration were supplied with the materials.
- Options: add an approved provider and secure secret management; keep a deterministic rule-based responder; defer the assistant checks.
- Trade-off: the local responder makes Promptfoo checks repeatable but provides no evidence about a live model.
- Decision: retain the deterministic responder for the practice build and label the model-backed evaluation gap clearly.
- Evidence: `src/server.ts` implements fixed rule matching; `package.json` and runtime configuration contain no model provider. Promptfoo results in `llm-evals/results.json` exercise the local stub.

## D-03: Keep data synthetic and local
- Context: this is a QA exercise and has no need for real customer data.
- Decision: use synthetic fixtures and bind the standalone server to localhost by default. Test runs share a disposable file-backed SQLite database so API-created records can be read directly by SQL tests.
- Evidence: `src/server.ts`, `playwright.config.ts`, `tests/db/queries.spec.ts`, and `tests/ui/journeys.spec.ts` show the database setup and cross-layer assertions.

## D-04: Make a product release recommendation separately from course sign-off
- Context: a course submission can be incomplete even if a narrow local test suite passes; a storefront release also needs production product and security criteria.
- Options: recommend production GO based on the passing local checks; recommend NO-GO for production while allowing only a supervised synthetic demo; block all use until every production gap is resolved.
- Trade-off: a supervised demo allows the verified test workflows to be reviewed without treating synthetic login, sample data, or a deterministic responder as production-ready.
- Evidence: see the current measured checks, open risks, and untested areas in `docs/QUALITY-REPORT.md` and `docs/LIMITATIONS.md`.
- Decision: recommend NO-GO for production. A controlled classroom demonstration may proceed only after the instructor accepts the target; this does not establish production readiness.
