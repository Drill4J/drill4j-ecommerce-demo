---
id: TC-BSK-18
title: Stock limit of 10 is enforced on add, merged add and update
reqs: ["REQ-BSK-06"]
priority: critical
type: boundary
layer: api
mode: api
effort: M
risk: high
automation: ["java:BasketServiceTest#addItemShouldAcceptQuantityWithinStockLimit"]
grade: Known gap: the stock limit must hold across POST and PATCH, and the existing within-limit tests do not verify its enforcement; no impact data.
---

## Preconditions
New user bsk06.api.<timestamp>@example.com with token T and an empty basket. P1 and P2 have stock 10.

## Steps
1. POST /basket/items with P1 quantity 11 => 400 containing 'exceeds available stock (10)'. P1 is not added.
2. POST /basket/items with P1 quantity 10 => 201 with P1 quantity 10.
3. POST /basket/items with P1 quantity 1 => 400 containing 'exceeds available stock (10)'.
4. POST /basket/items with P2 quantity 6, then again with P2 quantity 5 => The first returns 201. The second returns 400 containing 'exceeds available stock (10)'.
5. PATCH /basket/items/{P2} with {"quantity": 11} => 400 containing 'exceeds available stock (10)'.
6. GET /basket => P1 quantity is 10 and P2 quantity is 6.
7. PATCH /basket/items/{P2} with {"quantity": 10} => 200 with P2 quantity 10.

## Notes
Known gap (DRIFT-006). This tests the target behaviour and is expected to fail until the gap is closed.
