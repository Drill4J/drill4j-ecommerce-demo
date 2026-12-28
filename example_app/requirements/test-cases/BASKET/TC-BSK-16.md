---
id: TC-BSK-16
title: Add rejects invalid quantity, blank product id and unknown product
reqs: ["REQ-BSK-05"]
priority: high
type: negative
layer: api
mode: api
effort: M
risk: medium
grade: Basket-specific validation messages and status codes are not clearly verified by the generic exception handler tests; no impact data.
---

## Preconditions
New user bsk05.neg.<timestamp>@example.com with token T and an empty basket.

## Steps
1. POST /basket/items with {"productId": P1, "quantity": 0} => 400 with 'Validation failed for: quantity'.
2. POST /basket/items with {"productId": P1, "quantity": -1} => 400 with 'Validation failed for: quantity'.
3. POST /basket/items with {"productId": "", "quantity": 1} => 400 with 'Validation failed for: productId'.
4. POST /basket/items with {"productId": "   ", "quantity": 1} => 400 with 'Validation failed for: productId'.
5. POST /basket/items with {"productId": "no-such-product-999999", "quantity": 1} => 404.
6. GET /basket => items is [] and totalItems is 0.
