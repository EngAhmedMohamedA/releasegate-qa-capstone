# ReleaseGate QA Capstone

[![QA checks](https://github.com/EngAhmedMohamedA/releasegate-qa-capstone/actions/workflows/tests.yml/badge.svg?branch=main)](https://github.com/EngAhmedMohamedA/releasegate-qa-capstone/actions/workflows/tests.yml)

A synthetic, local practice storefront for demonstrating release readiness testing. It contains customer and admin personas, a product catalog, order placement, SQLite persistence, and a deterministic assistant endpoint. Use synthetic data only.

## Current status

This is a synthetic practice app because the supplied ZIP contains datasets but no starter application. The assignment brief says to confirm the target app with the instructor. Obtain written approval for this app or use the instructor-provided target before treating these results as final course evidence.

The assistant is a deterministic stub, not a language model. Promptfoo's 15 checks evaluate only this stub and do not satisfy a real model evaluation if the course expects a model-backed feature. The app uses fixed synthetic tokens and is not production authentication.

## Requirements

- Node.js 24 and npm
- Docker Desktop with Compose for local k6 and ZAP checks

```powershell
npm ci
npx playwright install chromium
npm test
npm run eval:llm
npm run scan:local
```

The app listens on `127.0.0.1:3000` for `npm start`. Playwright starts an isolated test server on `127.0.0.1:4317`. `npm run scan:local` starts the app inside the Compose network, runs k6 and the ZAP passive baseline against that local app, then shuts the containers down.

## Test coverage

- Playwright: UI journeys, API validation/authorization, and SQLite query checks
- Cross-layer journey: place order in the browser, verify its ID and total through the admin API backed by SQLite
- axe-core: automated accessibility scans on the home page and order journey
- Promptfoo: normal, edge, adversarial, and refusal cases against the deterministic assistant stub
- Seeded faults: intentionally introduce UI, API, and persistence errors; verify the targeted checks fail, then restore and rerun the suite
- k6: small local smoke only; not a capacity benchmark
- ZAP: passive baseline against the local practice app only; not a penetration test

See `docs/QUALITY-REPORT.md`, `docs/evidence/README.md`, and `docs/LIMITATIONS.md` for measured results and remaining gaps. The Playwright screenshots are genuine captures of the local app in `docs/evidence/screenshots/`.

## Submission links

- Public repository: https://github.com/EngAhmedMohamedA/releasegate-qa-capstone
- Defense video (8–10 minutes): not recorded yet; add the private AMIT Vimeo link after recording.

## Clean checkout

```powershell
npm ci
npx playwright install chromium
npm test
npm run eval:llm
```

Never commit `.env`, local databases, credentials, or personal data. The supplied AI metrics CSV is example data and is not a record of this project's time savings.
