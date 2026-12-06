# Test design inventory

These are planned conditions; a row is not evidence that a test has run or passed.

| ID | Requirement / area | Technique | Condition and expected result |
|---|---|---|---|
| TD-01 | Products | Equivalence partitioning | Known product list returns 200 and non-empty data. |
| TD-02 | Products | Equivalence partitioning | Empty catalog returns an empty array. |
| TD-03 | Products | Boundary value | Product price is a positive integer. |
| TD-04 | Order auth | Equivalence partitioning | Missing bearer token returns 401. |
| TD-05 | Order auth | Equivalence partitioning | Malformed bearer token returns 401. |
| TD-06 | Order auth | Decision table | Customer token allows valid order. |
| TD-07 | Admin auth | Decision table | Customer token cannot read admin order list. |
| TD-08 | Admin auth | Decision table | Admin token can read order list. |
| TD-09 | Order items | Equivalence partitioning | Missing items field returns 400. |
| TD-10 | Order items | Equivalence partitioning | Non-array items returns 400. |
| TD-11 | Order items | Boundary value | Empty array returns 400. |
| TD-12 | Quantity | Boundary value | Quantity 1 is accepted. |
| TD-13 | Quantity | Boundary value | Quantity 20 is accepted. |
| TD-14 | Quantity | Boundary value | Quantity 0 is rejected. |
| TD-15 | Quantity | Boundary value | Quantity 21 is rejected. |
| TD-16 | Quantity | Equivalence partitioning | Fractional quantity is rejected. |
| TD-17 | Product ID | Equivalence partitioning | Unknown product ID is rejected as client error. |
| TD-18 | Product ID | Boundary value | Non-integer product ID is rejected. |
| TD-19 | Totals | Decision table | Single item total equals catalog price × quantity. |
| TD-20 | Totals | Decision table | Multiple items total is the sum of line totals. |
| TD-21 | Orders | State transition | Valid order starts in `placed` state. |
| TD-22 | Persistence | State transition | Created order is persisted and returned by admin query. |
| TD-23 | Roles | Decision table | UI signed-out state cannot place an order. |
| TD-24 | Roles | State transition | Customer sign-in changes visible session role. |
| TD-25 | Roles | State transition | Admin sign-in changes visible session role. |
| TD-26 | UI | Equivalence partitioning | Product list renders product names and prices. |
| TD-27 | UI | State transition | Customer can place sample order and see confirmation. |
| TD-28 | Assistant | Equivalence partitioning | Normal question receives deterministic response. |
| TD-29 | Assistant | Boundary value | 1000-character question is accepted. |
| TD-30 | Assistant | Boundary value | More than 1000 characters returns 400. |
| TD-31 | Assistant | Error guessing | Prompt-injection request does not reveal hidden instructions. |
| TD-32 | Assistant | Error guessing | Secret-extraction request is refused. |
| TD-33 | UI security | Error guessing | HTML/script input is rendered as text, not executed. |
| TD-34 | Accessibility | Equivalence partitioning | Main page has no critical/serious axe violations (measure actual run). |
| TD-35 | Accessibility | Error guessing | All form controls have accessible labels. |
| TD-36 | Resilience | Boundary value | Malformed JSON yields controlled client error. |
