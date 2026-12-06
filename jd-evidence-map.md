# Evidence map — fictional practice QA role

The source is the fictional job description supplied with the course dataset, copied to `docs/sample-jd.txt`. This map describes repository evidence only; it does not claim personal employment, certifications, or experience.

| Job description criterion | Repository evidence | Evidence type / limit |
|---|---|---|
| Design test cases from stories | `docs/test-design.md`, `docs/traceability.md` | Designed conditions and trace links; not a real employer story set. |
| Maintain a regression suite | `tests/ui`, `tests/api`, `tests/db` | Playwright suite for the local synthetic app. |
| Report defects in Jira | `docs/BUG-template.md`, `defects/README.md` | Markdown workflow; no Jira project or issue is claimed. |
| Testing fundamentals and test design | `docs/STRATEGY.md`, `docs/test-design.md` | Risk ranking and named techniques in a practice capstone. |
| Playwright / TypeScript | `tests/**/*.spec.ts`, `playwright.config.ts` | Executable browser and API checks. |
| API testing | `tests/api/endpoints.spec.ts` | Local REST-like endpoints, including auth and validation. |
| Basic SQL | `tests/db/queries.spec.ts`, `src/server.ts` | SQLite persistence, joins, aggregation and order checks. |
| Git and CI/CD | `.github/workflows/tests.yml` | Workflow configuration; hosted run evidence requires the repository to be published. |
| Jira defect reporting | `docs/BUG-template.md` | Template only; no external Jira submission. |
| Clear written English | Project Markdown files | Writing sample; student should review before publication. |
| 1–2 years testing experience | No repository evidence | Personal experience must be supplied by the student. |
| ISTQB CTFL | No repository evidence | Certification status must be supplied by the student. |
| Appium/mobile testing | Not covered | Marked as a gap in `docs/LIMITATIONS.md`. |
| AI feature testing | `llm-evals/promptfooconfig.yaml`, `llm-evals/results.json` | Evaluates a deterministic local stub, not a real model. |
