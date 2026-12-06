# Seeded fault exercise

Run `npm run test:stability` for repeated suites and `powershell -NoProfile -ExecutionPolicy Bypass -File scripts/seeded-fault-validation.ps1` for the controlled fault exercise. The fault flag is used only by the synthetic local application.

| Layer | Seeded failure | Targeted check | Observed outcome |
|---|---|---|---|
| UI | Render 999 EGP instead of catalog prices | `catalog shows all product names and prices before sign-in` | Expected mismatch; test failed while fault enabled |
| API | Return total one unit above calculated total | `valid customer order returns its calculated response schema` | Expected total mismatch; test failed while fault enabled |
| Database | Persist total one unit above order-item sum | `API-created order total matches its persisted order-item lines` | Direct SQL mismatch assertion failed as expected |
| Authorization | Allow customer token to read admin orders | `customer cannot read admin orders` | Expected 403; endpoint returns 200 only while `SEED_FAULT=auth` is enabled |

After clearing `SEED_FAULT`, the full suite passed. The real run output is preserved in `docs/evidence/seeded-faults.txt`.
