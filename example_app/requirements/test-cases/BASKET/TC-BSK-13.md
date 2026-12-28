---
id: TC-BSK-13
title: DELETE removes an item and returns 404 for an absent one
reqs: ["REQ-BSK-04"]
priority: high
type: negative
layer: api
mode: api
effort: S
risk: medium
automation: ["java:BasketControllerWebMvcTest#removeBasketItemShouldReturnNoContent"]
grade: The DELETE 204 path is covered by the WebMvc test, whose name does not show the repeated-delete 404; no impact data.
---

## Preconditions
New user bsk04.api.<timestamp>@example.com with token T. P1 quantity 2 and P2 quantity 1 are in the basket.

## Steps
1. DELETE /basket/items/{P1} => 204.
2. GET /basket => Only P2 is present, totalItems is 1 and subtotal equals the P2 price.
3. DELETE /basket/items/{P1} again => 404.
4. GET /basket => P2 is still present with quantity 1.
