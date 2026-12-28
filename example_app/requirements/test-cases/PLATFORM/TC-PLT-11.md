---
id: TC-PLT-11
title: Rejected order leaves orders and basket unchanged
reqs: ["REQ-PLT-06"]
priority: critical
type: negative
layer: api
mode: api
effort: M
risk: high
grade: A rejected order must leave orders and basket unchanged, a money-related known gap observable through the API (no impact data).
---

## Preconditions
User plt06-<ts>@example.test has 2 units of product 1 in the basket and no orders.

## Steps
1. GET /api/v1/basket and record its contents. => The basket has product 1 with quantity 2.
2. POST /api/v1/orders with all required delivery and payment fields missing. => 4xx validation error.
3. GET /api/v1/orders. => The order list is empty.
4. GET /api/v1/basket. => Contents are identical to the recorded basket.

## Notes
Known gap DRIFT-027: expected to fail until closed.
