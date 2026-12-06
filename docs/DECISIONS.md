# Decisions

## D-01: Use a synthetic local storefront
- Context: No starter application or authorized target was included in the dataset ZIP.
- Options: wait for starter app; use a public demo; make a small self-owned practice app.
- Trade-off: a self-owned app is safe and reproducible but may not match the course's intended application.
- Evidence: the attached ZIP contains only `ai-log.csv`, `sample-jd.txt`, and its README.
- Decision: use a synthetic local app for initial QA practice. Confirm with the instructor whether this satisfies target-app expectations.

## D-02: Keep the assistant deterministic
- Context: The brief requires Promptfoo evaluation but supplies no model/provider credentials.
- Options: configure a real provider with a secret; make a deterministic local stub; defer evaluation.
- Trade-off: the stub is safe and repeatable but cannot establish real LLM quality or robustness.
- Evidence: local `/api/assistant` response logic in `src/server.ts`.
- Decision: deterministic stub for the practice build. Promptfoo/model evaluation remains a gap pending an approved model/provider.

## D-03: Keep all data synthetic and local
- Context: This is a QA exercise.
- Options: use realistic user data; synthetic fixtures.
- Trade-off: synthetic data does not model all production distributions.
- Evidence: app fixtures and local-only listener.
- Decision: synthetic data and localhost only.

## D-04: Do not claim unobserved outcomes
- Context: the brief grades evidence and warns against invented results.
- Decision: report only measured runs and real artifacts. Current release status is not assessed.
