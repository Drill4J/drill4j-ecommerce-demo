---
id: TC-BSK-19
title: Checkout preview and place order re-validate stock and keep the basket
reqs: ["REQ-BSK-06"]
priority: critical
type: negative
layer: unit
mode: unit
effort: M
risk: high
grade: Known gap: stock re-validation at preview and order placement is money-related service logic with no existing negative test; no impact data.
---

## Preconditions
Order service test with a basket seeded directly in the repository with P1 quantity 11. P1 stock is 10 and the user has no orders.

## Steps
1. Call checkout preview => It fails with an error containing 'exceeds available stock (10)'.
2. Call place order with otherwise valid checkout data => It fails with an error containing 'exceeds available stock (10)'.
3. Read the user's orders => No order was created.
4. Read the basket => P1 is still there with quantity 11.

## Notes
Known gap (DRIFT-006). Expected to fail until the gap is closed.
