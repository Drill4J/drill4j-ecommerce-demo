---
id: TC-MOB-05
title: Checkout with invalid data is rejected on a device as on web
reqs: ["REQ-MOB-01"]
priority: high
type: negative
layer: mobile
mode: deferred
effort: M
risk: high
grade: Rejection of invalid orders in the mobile checkout cannot be exercised until the planned app exists (no impact data).
---

## Preconditions
Run on iOS and on Android. User mob.neg.<timestamp>@example.com is logged in on mobile and web with 1 unit of Product A in the basket.

## Steps
1. On mobile checkout, leave all delivery fields empty and try to place the order. => No order is created and each required field is flagged, matching web behaviour.
2. Fill all fields with valid data except phone "abc" and try to place the order. => The value is handled exactly as on web: the same rejection or acceptance and an equivalent message.
3. Compare the basket and order history with the state before these attempts. => For rejected attempts, the basket still contains Product A and no new order exists.

## Notes
Validation rules belong to REQ-CHK-01..11, which were not provided; web is the oracle.
