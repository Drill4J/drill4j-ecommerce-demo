---
id: TC-BSK-04
title: Line totals, item count and subtotal are calculated correctly
reqs: ["REQ-BSK-02"]
priority: high
type: functional
layer: api
mode: api
effort: M
risk: high
grade: Money calculations are observable in the basket payload, and no listed API test name shows that line totals, item count, subtotal or the empty basket are verified (no impact data).
---

## Preconditions
A basket calculation fixture with product A at 19.99 and product B at 5.50.

## Steps
1. Calculate a basket with A quantity 3 and B quantity 2 => Line total A is 59.97 and line total B is 11.00, with no floating-point error.
2. Read the basket totals => totalItems is 5 and subtotal is 70.97.
3. Calculate an empty basket => items is empty, totalItems is 0 and subtotal is 0.
