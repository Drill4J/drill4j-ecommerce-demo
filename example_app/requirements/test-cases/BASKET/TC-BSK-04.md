---
id: TC-BSK-04
title: Line totals, item count and subtotal are calculated correctly
reqs: ["REQ-BSK-02"]
priority: high
type: functional
layer: unit
mode: unit
effort: S
risk: high
automation: ["java:BasketServiceTest#calculateSubtotalShouldReturnSumOfLineTotals"]
grade: Line total and subtotal arithmetic is pure money logic, and the existing test covers the subtotal sum; no impact data.
---

## Preconditions
A basket calculation fixture with product A at 19.99 and product B at 5.50.

## Steps
1. Calculate a basket with A quantity 3 and B quantity 2 => Line total A is 59.97 and line total B is 11.00, with no floating-point error.
2. Read the basket totals => totalItems is 5 and subtotal is 70.97.
3. Calculate an empty basket => items is empty, totalItems is 0 and subtotal is 0.
