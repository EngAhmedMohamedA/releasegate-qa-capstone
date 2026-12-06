# Clarifying questions and assumptions

| Question to product owner | Working assumption if unanswered | Risk |
|---|---|---|
| Which user roles and permissions are required? | Customer creates orders; admin can inspect all orders. | High: unauthorized access or blocked operations. |
| What login/session mechanism is intended? | Local-only synthetic bearer tokens for the practice app. | High: not suitable for production. |
| Can customers view only their own orders? | Yes; an ownership endpoint is not yet implemented. | High: cross-account data exposure. |
| What are valid product, quantity and order limits? | Positive integer product IDs; quantity 1–20; known products only. | Medium: invalid totals or rejected valid orders. |
| How should duplicate items and empty carts behave? | Empty carts are rejected; duplicate item behavior needs confirmation. | Medium: totals may be wrong. |
| What currency, tax, discount and rounding rules apply? | EGP integer minor units, no tax or discount in the sample. | Medium: price mismatch. |
| What should happen if a product changes during checkout? | Not specified; no inventory/price concurrency behavior exists yet. | High: stale/incorrect orders. |
| What data may be sent to the assistant? | Synthetic, non-sensitive prompt only; no persistent conversation. | High: privacy and prompt-injection concerns. |
