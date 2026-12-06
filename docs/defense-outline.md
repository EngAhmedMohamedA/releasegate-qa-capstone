# Defense recording outline (8–10 minutes)

Use this as a speaking guide while showing the real local app and reports. Record your own screen and voice, and only describe runs you personally reviewed.

1. **0:00–1:00 — Scope and target**
   - Explain the practice storefront, synthetic data, roles, orders, SQLite, and deterministic assistant.
   - State that the starter ZIP supplied datasets but no application; show the written instructor approval if obtained.
2. **1:00–2:00 — Risks and questions**
   - Show the risk register and the unresolved product questions.
   - Focus on customer/admin authorization, totals, persistence, and prompt handling.
3. **2:00–4:00 — Test approach and walkthrough**
   - Show a genuine customer order in the browser.
   - Show that the cross-layer test matches the UI order ID and total with the admin query.
   - Briefly show API validation and SQL JOIN/GROUP BY checks.
4. **4:00–5:00 — Assistant evaluation**
   - Explain that the current endpoint is deterministic and the 15 Promptfoo cases only verify this local behavior.
   - Do not present these as results from a live language model.
5. **5:00–6:00 — Accessibility and evidence**
   - Show the two axe scans and the genuine screenshots.
   - Mention that automated checks do not replace keyboard or screen-reader review.
6. **6:00–7:00 — Seeded fault exercise**
   - Show the three intentionally introduced faults, each targeted failure, and the final restored 37-test pass.
7. **7:00–8:00 — Non-functional results**
   - Show k6: 20 requests, 40 checks, no failed requests, p95 6.64 ms under two VUs for 10 seconds.
   - Show ZAP: 65 pass, zero fail, three warning categories; point out the CSP error-route warning and its defect report.
8. **8:00–9:00 — Limitations and release recommendation**
   - Explain the open CSP hardening item, synthetic app approval, production auth/scale gaps, and model-backed evaluation gap.
   - State the current NO-GO for course sign-off until prerequisites and the defense evidence are complete.
9. **9:00–10:00 — Reproduction**
   - Show README commands and the CI workflows. Include the real public repository URL and Actions run after publication.
