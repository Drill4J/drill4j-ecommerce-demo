---
id: TC-BSK-10
title: PATCH rejects quantity below 1 and an absent item
reqs: ["REQ-BSK-03"]
priority: high
type: negative
layer: api
mode: api
effort: S
risk: medium
automation: ["java:BasketServiceTest#updateItemQuantityShouldThrowWhenItemDoesNotExist"]
grade: The 400 and 404 mappings for PATCH are only observable at the HTTP boundary; no impact data.
---

## Preconditions
New user bsk03.neg.<timestamp>@example.com with token T. Only P1, quantity 2, is in the basket.

## Steps
1. PATCH /basket/items/{P1} with {"quantity": 0} => 400.
2. PATCH /basket/items/{P1} with {"quantity": -3} => 400.
3. PATCH /basket/items/{P2} with {"quantity": 1} => 404.
4. GET /basket => Only P1 is present, with quantity 2.
