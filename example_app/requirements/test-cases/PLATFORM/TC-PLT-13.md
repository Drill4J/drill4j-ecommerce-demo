---
id: TC-PLT-13
title: Concurrent checkouts and basket changes by one user are not interleaved
reqs: ["REQ-PLT-06"]
priority: critical
type: boundary
layer: api
mode: api
effort: L
risk: high
grade: Concurrent checkout and basket requests need repeated parallel API calls to expose the known-gap race, and results may be flaky (no impact data).
---

## Preconditions
User plt06c-<ts>@example.test has 1 unit of product 1 in the basket. Valid checkout data is prepared. Product 2 is in stock.

## Steps
1. Send two identical POST /api/v1/orders requests simultaneously. => Exactly one succeeds and the other is rejected.
2. GET /api/v1/orders and GET /api/v1/basket. => There is exactly one order, with 1 unit of product 1, and the basket is empty.
3. Add 1 unit of product 1, then simultaneously send POST /api/v1/orders and POST /api/v1/basket/items for 1 unit of product 2. => The order request succeeds and the add request succeeds.
4. GET the newest order and the basket. => Product 2 is in exactly one of them; it is neither lost nor duplicated.
5. Repeat the two previous steps 20 times with new users. => Every run keeps product 2 in exactly one place.

## Notes
Known gap DRIFT-027: expected to fail until closed.
