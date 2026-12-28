---
id: TC-MOB-07
title: Reorder a previous order on a device
reqs: ["REQ-MOB-02"]
priority: high
type: functional
layer: mobile
mode: deferred
effort: L
risk: high
grade: Reorder creates a new paid order from a device and depends on the planned REQ-MOB-02 mobile feature (no impact data).
---

## Preconditions
Run on iOS and on Android. User mob.reorder.<timestamp>@example.com has one previous order with 2 units of Product A and 1 unit of Product B, has an empty basket and is logged in. Both products are in stock.

## Steps
1. Open the order history on mobile. => The previous order is listed with its items and total.
2. Choose reorder on that order. => The app behaves as web reorder does, and Product A (quantity 2) and Product B (quantity 1) are carried into the new order or basket.
3. Complete the flow with Cash on Delivery. => A confirmation shows a new order identifier different from the original.
4. Return to the order history. => Both the original order, unchanged, and the new order are listed.

## Notes
Planned (DRIFT-033). The checklist item moves to implemented only after this passes on a device.
