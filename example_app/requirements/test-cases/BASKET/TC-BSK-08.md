---
id: TC-BSK-08
title: Quantity update logic sets an absolute value and rejects values below 1
reqs: ["REQ-BSK-03"]
priority: high
type: boundary
layer: unit
mode: unit
effort: S
risk: high
automation: ["java:BasketServiceTest#updateItemQuantityShouldChangeExistingItemQuantity"]
grade: Absolute quantity update is service logic covered by the existing test, whose name does not show the below-1 rejections; no impact data.
---

## Preconditions
Basket service fixture with P1 quantity 2, unit price 10.00 and stock 10.

## Steps
1. Update P1 to quantity 5 => P1 quantity is 5 (not 7), line total and subtotal are 50.00.
2. Update P1 to quantity 1 => P1 quantity is 1 and subtotal is 10.00.
3. Update P1 to quantity 0 => A validation error is raised and quantity stays 1.
4. Update P1 to quantity -1 => A validation error is raised and quantity stays 1.
