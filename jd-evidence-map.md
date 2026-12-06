# Evidence map — fictional practice QA role

The source is the fictional job description supplied with the course dataset, copied to `docs/sample-jd.txt`. This map describes repository evidence only; it does not claim personal employment, certifications, or experience.

| Job description criterion | Repository evidence | Evidence strength and limit |
|---|---|---|
| Design test cases from stories | `docs/test-design.md`, `docs/traceability.md` | Partial: designed conditions and trace links; not a real employer story set. |
| Maintain a regression suite | `tests/ui`, `tests/api`, `tests/db` | Strong repository evidence: Playwright suite for the local synthetic app. |
| Report defects in Jira | `docs/BUG-template.md`, `defects/README.md` | Partial: Markdown workflow; no Jira project or issue is claimed. |
| Testing fundamentals and test design | `docs/STRATEGY.md`, `docs/test-design.md` | Strong repository evidence: risk ranking and named techniques in a practice capstone. |
| Playwright / TypeScript | `tests/**/*.spec.ts`, `playwright.config.ts` | Strong repository evidence: executable browser and API checks. |
| API testing | `tests/api/endpoints.spec.ts` | Strong repository evidence: local endpoints, including auth and validation. |
| Basic SQL | `tests/db/queries.spec.ts`, `src/server.ts` | Strong repository evidence: SQLite persistence, joins, aggregation and order checks. |
| Git and CI/CD | `.github/workflows/tests.yml` | Strong repository evidence: workflow configuration and hosted run; this does not establish workplace experience. |
| Jira defect reporting | `docs/BUG-template.md` | No evidence of Jira use; template only. |
| Clear written English | Project Markdown files | Partial repository evidence: project documentation sample. |
| 1–2 years testing experience | No repository evidence | No repository evidence; personal experience cannot be inferred. |
| ISTQB CTFL | No repository evidence | No repository evidence; certification status cannot be inferred. |
| Appium/mobile testing | Not covered | Marked as a gap in `docs/LIMITATIONS.md`. |
| AI feature testing | `llm-evals/promptfooconfig.yaml`, `llm-evals/results.json` | Evaluates a deterministic local stub, not a real model. |
