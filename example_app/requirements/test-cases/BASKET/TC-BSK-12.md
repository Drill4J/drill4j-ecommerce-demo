---
id: TC-BSK-12
title: Removing a line in the service recalculates totals and fails for an absent item
reqs: ["REQ-BSK-04"]
priority: medium
type: functional
layer: unit
mode: unit
effort: S
risk: medium
automation: ["java:BasketServiceTest#removeItemShouldDeleteExistingItem","java:BasketServiceTest#removeItemShouldThrowWhenItemDoesNotExist"]
grade: Removal and the not-found error are service logic covered by the two existing tests; no impact data.
---

## Preconditions
Basket service fixture with A (10.00 x 2) and B (5.00 x 1).

## Steps
1. Remove A => Only B remains, totalItems is 1 and subtotal is 5.00.
2. Remove A again => A not-found error is raised and B is unchanged.
3. Remove B => items is empty, totalItems is 0 and subtotal is 0.
