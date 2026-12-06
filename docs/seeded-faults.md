# Seeded fault exercise

Run `./scripts/seeded-fault-validation.ps1` in PowerShell. Each fault is selected by `SEED_FAULT` and is restricted to this synthetic application:

| Layer | Seed | Expected failing check | Restoration |
|---|---|---|---|
| UI | Render a wrong catalog price | `catalog renders products and prices` | Remove `SEED_FAULT`; render actual DB price. |
| API | Return a total one unit higher than the computed total | `valid customer order returns calculated total` | Remove `SEED_FAULT`; report computed total. |
| Database | Persist a total one unit higher than the computed total | `an order is visible through the admin query after API creation` | Remove `SEED_FAULT`; persist correct total. |

The script requires each selected test to fail while its fault is active, then runs the full clean suite after clearing the flag. Observed outcomes are written to `docs/evidence/seeded-faults.txt`; inspect that log before relying on it.
