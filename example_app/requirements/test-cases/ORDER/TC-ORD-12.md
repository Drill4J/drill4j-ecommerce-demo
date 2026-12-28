---
id: TC-ORD-12
title: Cancel a placed order from Account within 24 hours
reqs: ["REQ-ORD-03"]
priority: critical
type: functional
layer: e2e
mode: playwright
effort: M
risk: high
automation: ["e2e:checkout-account-and-protection.spec.ts#C7 Place COD order then cancel from Account","java:OrderControllerWebMvcTest#cancelOrderShouldReturnCancelledStatus","java:OrderServiceTest#cancelOrderShouldChangePlacedCodToCancelled"]
grade: C7 covers cancelling from Account, though its title does not show the message or reload assertions needed for the REQ-ORD-03 known gap (no impact data).
---

## Preconditions
buyer-a is signed in and placed order A1 (PLACED_COD) less than 5 minutes ago.

## Steps
1. Open Account. => A1 is listed with status 'PLACED_COD' and a cancel action.
2. Cancel A1, confirming if prompted. => The message 'Order A1 cancelled.' is shown, with A1 replaced by the real order id.
3. Check A1 in the list. => A1 is still listed with status 'CANCELLED'.
4. Reload Account. => A1 still has status 'CANCELLED'.

## Notes
REQ-ORD-03 is known-gap (DRIFT-003, DRIFT-014). It may fail until the gaps are closed.
