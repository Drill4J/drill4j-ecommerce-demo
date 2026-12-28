---
id: TC-BSK-12
title: Removing a line in the service recalculates totals and fails for an absent item
reqs: ["REQ-BSK-04"]
priority: medium
type: functional
layer: api
mode: api
effort: S
risk: medium
automation: ["java:BasketControllerWebMvcTest#removeBasketItemShouldReturnNoContent"]
grade: Removal is verifiable over the API and the linked test covers the successful delete, but its name does not show total recalculation or the not-found error for an absent item (no impact data).
---

## Preconditions
Basket service fixture with A (10.00 x 2) and B (5.00 x 1).

## Steps
1. Remove A => Only B remains, totalItems is 1 and subtotal is 5.00.
2. Remove A again => A not-found error is raised and B is unchanged.
3. Remove B => items is empty, totalItems is 0 and subtotal is 0.
