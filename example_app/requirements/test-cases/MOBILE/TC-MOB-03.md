---
id: TC-MOB-03
title: Complete a COD checkout on a device and view the confirmation
reqs: ["REQ-MOB-01"]
priority: critical
type: functional
layer: mobile
mode: deferred
effort: L
risk: high
grade: The end-to-end COD checkout on a device handles money and needs the planned mobile app and Mobitru device cloud (no impact data).
---

## Preconditions
Run on iOS and on Android. New user mob.core.<timestamp>@example.com is logged in with 2 units of Product A in the basket. Delivery data: name "Mob Tester", address "1 Test Street", city "London", postcode "SW1A 1AA", phone "+447700900123", adjusted to the fields and formats of web checkout.

## Steps
1. Open the basket and tap checkout. => The checkout screen opens with the same required fields and order summary as web checkout.
2. Enter the delivery data. => All values are accepted with no validation errors.
3. Select Cash on Delivery as the payment method. => COD is selected and no card details are requested.
4. Place the order. => A confirmation screen appears with an order identifier, and the items, quantity and total match the basket.
5. Open the basket. => The basket is in the same post-order state as on web after a successful order.

## Notes
Parity check for REQ-CHK-01..11 (happy path) and REQ-ORD-01. Planned requirement (DRIFT-033).
