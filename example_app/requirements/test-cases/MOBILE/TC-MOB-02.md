---
id: TC-MOB-02
title: Add, update and remove basket items on a device
reqs: ["REQ-MOB-01"]
priority: critical
type: functional
layer: mobile
mode: deferred
effort: M
risk: high
grade: Mobile basket totals involve money, but REQ-MOB-01 is planned and web or Java basket tests do not verify the device behaviour (no impact data).
---

## Preconditions
Run on iOS and on Android. New user mob.basket.<timestamp>@example.com is logged in with an empty basket. Product A and Product B are in stock.

## Steps
1. Add 1 unit of Product A to the basket. => The basket contains Product A with quantity 1 and a line total equal to its unit price.
2. Add 1 unit of Product B to the basket. => The basket contains both products and the total matches what web shows for the same contents.
3. Change the quantity of Product A to 3. => Product A shows quantity 3, and its line total and the basket total are recalculated as web would.
4. Remove Product B from the basket. => Only Product A with quantity 3 remains and the total is recalculated.

## Notes
Parity check for REQ-BSK-02..04. Planned requirement (DRIFT-033).
