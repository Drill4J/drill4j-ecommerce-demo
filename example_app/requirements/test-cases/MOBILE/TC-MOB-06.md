---
id: TC-MOB-06
title: Checkout is not possible with an empty basket on a device
reqs: ["REQ-MOB-01"]
priority: medium
type: boundary
layer: mobile
mode: deferred
effort: S
risk: medium
grade: The empty-basket checkout block is mobile UI behaviour under a planned requirement (no impact data).
---

## Preconditions
Run on iOS and on Android. New user mob.empty.<timestamp>@example.com is logged in with an empty basket.

## Steps
1. Open the basket on mobile. => An empty basket state is shown.
2. Attempt to proceed to checkout. => Checkout is blocked in the same way as on web and no order can be placed.
3. Open the user's order history on web. => No orders exist for this user.

## Notes
Assumes web blocks empty-basket checkout; confirm against REQ-CHK.
