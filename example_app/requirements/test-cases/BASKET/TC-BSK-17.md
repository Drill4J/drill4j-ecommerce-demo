---
id: TC-BSK-17
title: Adding an out-of-stock product is rejected
reqs: ["REQ-BSK-05"]
priority: high
type: negative
layer: unit
mode: unit
effort: S
risk: medium
automation: ["java:BasketServiceTest#addItemShouldThrowWhenProductIsOutOfStock"]
grade: Out-of-stock rejection is service logic covered by the existing test; no impact data.
---

## Preconditions
Basket service or controller test with product 'oos-1' stubbed with stock 0 and an empty basket.

## Steps
1. Submit an add request for 'oos-1' with quantity 1 => The request is rejected and maps to HTTP 400.
2. Read the error message => It is 'Product is out of stock: oos-1'.
3. Read the basket => It is still empty.
