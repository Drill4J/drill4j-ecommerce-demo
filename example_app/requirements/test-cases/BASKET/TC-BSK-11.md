---
id: TC-BSK-11
title: Changing quantity in the UI updates all totals
reqs: ["REQ-BSK-03"]
priority: high
type: functional
layer: e2e
mode: playwright
effort: M
risk: high
automation: ["e2e:products-and-basket.spec.ts#E2E-008 Basket update/remove updates UI"]
grade: Recalculation of totals and header after editing the field is a UI flow covered at least partly by E2E-008; no impact data.
---

## Preconditions
User bsk03.ui.<timestamp>@example.com is signed in on /basket with P1 quantity 1.

## Steps
1. Inspect the P1 quantity control => It is a numeric field with minimum 1 and value 1.
2. Set the value to 4 and commit with Tab => Line total and Subtotal equal P1 price * 4.
3. Read the item counters => The page shows 'Items: 4' and the header 'Basket (4)'.
4. Set the value to 2 and commit with Tab => Subtotal equals P1 price * 2, 'Items: 2' and 'Basket (2)' are shown.
5. Enter 0 and commit with Tab, then GET /basket for this user => The API quantity is still at least 1 (2).
