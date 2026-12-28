---
id: TC-BSK-09
title: PATCH sets the absolute quantity and returns the updated basket
reqs: ["REQ-BSK-03"]
priority: high
type: functional
layer: api
mode: api
effort: S
risk: high
automation: ["java:OrderFlowIntegrationTest#shouldUpdateBasketQuantity","java:BasketControllerWebMvcTest#updateBasketItemShouldReturnUpdatedBasket"]
grade: The PATCH response and persisted quantity are API behaviour covered by the existing integration and WebMvc tests; no impact data.
---

## Preconditions
New user bsk03.ok.<timestamp>@example.com with token T. P1 quantity 2 is in the basket.

## Steps
1. PATCH /basket/items/{P1} with {"quantity": 5} => 200 with the basket, P1 quantity 5 (not 7).
2. Inspect the totals in the response => totalItems is 5, lineTotal and subtotal equal P1 price * 5.
3. GET /basket => P1 quantity is still 5.
