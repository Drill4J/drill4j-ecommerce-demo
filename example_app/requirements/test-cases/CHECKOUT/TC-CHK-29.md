---
id: TC-CHK-29
title: Order creation rolls back if basket clearing fails
reqs: ["REQ-CHK-11"]
priority: high
type: negative
layer: unit
mode: api
effort: L
risk: high
grade: Proving rollback for the REQ-CHK-11 known gap needs a Java integration test with a real transaction and injected failure, which a mocked unit test cannot show (no impact data).
---

## Preconditions
Order service test with a transactional test database; basket has 1 x T-40.00.

## Steps
1. Inject an exception into the basket clearing operation and place the order. => Placement reports a failure.
2. Query the orders for the user. => No order or order item rows exist.
3. Query the basket. => It still contains 1 x T-40.00.

## Notes
Known-gap requirement.
