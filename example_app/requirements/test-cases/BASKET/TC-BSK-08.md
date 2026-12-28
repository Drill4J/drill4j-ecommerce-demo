---
id: TC-BSK-08
title: Quantity update logic sets an absolute value and rejects values below 1
reqs: ["REQ-BSK-03"]
priority: high
type: boundary
layer: api
mode: api
effort: S
risk: high
automation: ["java:OrderFlowIntegrationTest#shouldUpdateBasketQuantity","java:BasketControllerWebMvcTest#updateBasketItemShouldReturnUpdatedBasket"]
grade: Quantity updates affect totals and the linked tests cover the update path, but their names do not show that 0 or -1 is rejected (no impact data).
---

## Preconditions
Basket service fixture with P1 quantity 2, unit price 10.00 and stock 10.

## Steps
1. Update P1 to quantity 5 => P1 quantity is 5 (not 7), line total and subtotal are 50.00.
2. Update P1 to quantity 1 => P1 quantity is 1 and subtotal is 10.00.
3. Update P1 to quantity 0 => A validation error is raised and quantity stays 1.
4. Update P1 to quantity -1 => A validation error is raised and quantity stays 1.
