---
id: TC-CHK-32
title: Empty basket is rejected on preview and place
reqs: ["REQ-CHK-12","REQ-CHK-05"]
priority: high
type: negative
layer: api
mode: api
effort: S
risk: medium
automation: ["java:BasketServiceTest#ensureNotEmptyShouldThrowWhenBasketIsEmpty"]
grade: The 400 responses on preview and order need HTTP verification, which the basket service's empty-check test does not provide (no impact data).
---

## Preconditions
Authenticated new user with an empty basket.

## Steps
1. POST /checkout/preview with valid shipping data. => 400 'Basket is empty'.
2. POST /orders with valid shipping data. => 400 'Basket is empty'.
3. GET the user's orders. => No orders exist.
