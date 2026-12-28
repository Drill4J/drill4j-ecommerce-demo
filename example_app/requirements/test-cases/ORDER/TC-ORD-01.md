---
id: TC-ORD-01
title: Confirmation shows all order details after placing a cash-on-delivery order
reqs: ["REQ-ORD-01"]
priority: critical
type: functional
layer: e2e
mode: playwright
effort: M
risk: high
automation: ["e2e:checkout-account-and-protection.spec.ts#E2E-009..013 Full checkout flow to confirmation; basket cleared","e2e:checkout-account-and-protection.spec.ts#C3 Checkout with in-stock basket places COD order"]
grade: The confirmation total and details are visible only in the UI, and the listed tests cover checkout and COD placement but their titles do not show the field-level assertions needed for the known gap (no impact data).
---

## Preconditions
buyer-a is signed in. The basket holds 2 x P1 and 1 x P2. P1 and P2 are in stock.

## Steps
1. Go through checkout with recipient 'Alex Test', address '1 Test Street', city 'Testville', postal code '10001', and stop before placing the order. Record the displayed total. => Checkout shows 2 x P1, 1 x P2 and a total.
2. Place the order with cash on delivery. => A confirmation view opens with the heading 'Order confirmed'.
3. Read the order header fields. => A non-empty Order ID, Status 'PLACED_COD', a cash-on-delivery Payment method and a Total equal to the recorded total are shown.
4. Read the items section. => Exactly two lines are shown: P1 with quantity 2 and P2 with quantity 1.
5. Read the shipping summary. => It shows 'Alex Test', '1 Test Street', 'Testville' and '10001'.
6. Read the payment message. => A message states that the order is paid in cash on delivery.

## Notes
REQ-ORD-01 is known-gap (DRIFT-008). The case tests the target behaviour and may fail until the gap is closed.
