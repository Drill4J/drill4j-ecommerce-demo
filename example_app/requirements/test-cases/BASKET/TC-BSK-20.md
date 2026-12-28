---
id: TC-BSK-20
title: UI cannot hold a quantity above the available stock
reqs: ["REQ-BSK-06"]
priority: high
type: boundary
layer: e2e
mode: playwright
effort: M
risk: high
grade: Known gap: the inline stock message and capped quantity are only observable in the UI; no impact data.
---

## Preconditions
User bsk06.ui.<timestamp>@example.com is signed in on /basket with P1 quantity 10.

## Steps
1. Set the P1 quantity to 11 and commit with Tab => A message containing 'exceeds available stock (10)' is shown near the field.
2. GET /basket for this user => P1 quantity is 10.
3. Reload /basket => P1 quantity 10, 'Items: 10' and Subtotal equal to P1 price * 10 are shown.

## Notes
Known gap (DRIFT-006). Expected to fail until the gap is closed.
