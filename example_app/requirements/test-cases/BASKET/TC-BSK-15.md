---
id: TC-BSK-15
title: Adding a product returns 201 and repeated adds merge quantity
reqs: ["REQ-BSK-05"]
priority: critical
type: functional
layer: api
mode: api
effort: S
risk: high
automation: ["java:BasketControllerWebMvcTest#addBasketItemWithinStockLimitShouldReturnCreated","java:BasketServiceTest#addItemShouldMergeQuantityForSameProduct"]
grade: The 201 response and quantity merge are covered by the existing WebMvc and service tests; no impact data.
---

## Preconditions
New user bsk05.add.<timestamp>@example.com with token T and an empty basket.

## Steps
1. POST /basket/items with {"productId": P1, "quantity": 2} => 201 with a basket holding one P1 line of quantity 2.
2. POST /basket/items with {"productId": P1, "quantity": 3} => 201 with a single P1 line of quantity 5.
3. Inspect the totals => totalItems is 5 and subtotal equals P1 price * 5.
4. GET /basket => The same single line and totals are returned.
