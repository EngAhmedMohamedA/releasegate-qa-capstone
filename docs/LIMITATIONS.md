# Limitations

| Area | Not covered | Why | Risk | Next step |
|---|---|---|---|---|
| Product target | Course starter/practice app integration | No app was included in the supplied ZIP | High: behaviors may not match rubric target | Confirm approved target with instructor or provide starter app |
| Authentication | Real sessions, password handling, token expiry | Fixed synthetic tokens are local test fixtures | High: no production security claim is possible | Replace only in an explicitly authorized practice target |
| Authorization | Customer-specific order history | No customer order endpoint exists yet | High: ownership scenarios not demonstrated | Define and add ownership rule and negative tests |
| AI | External LLM behavior | Local assistant is deterministic and no provider credentials supplied | High: no claims about model behavior | Choose approved provider/model and secret handling before evaluation |
| Database | Reset/migration/transaction strategy | Minimal in-memory schema | Medium: persistence and recovery unproven | Add disposable file-backed DB, reset command, and transaction tests |
| Accessibility | Full assistive technology review | Automated axe smoke only is planned | Medium: automated scans miss usability issues | Keyboard and screen-reader walkthrough |
| Load | Production throughput/soak | A small local smoke check only is planned | Medium: no capacity conclusion | Run limited k6 smoke and record exact environment/results |
| Security | Full ZAP scan or production assurance | Local practice target only; baseline not yet run | High: no security certification implied | Run passive baseline only on local app and review alerts |
| Evidence | Screenshots, CI artifacts, run history, video | Not captured/recorded yet | High: rubric evidence incomplete | Capture genuine local run artifacts and record defense video |
| Delivery | Public GitHub repo | No account/email destination configured | High: submission link unavailable | User must provide/confirm GitHub account identity and publish target |
