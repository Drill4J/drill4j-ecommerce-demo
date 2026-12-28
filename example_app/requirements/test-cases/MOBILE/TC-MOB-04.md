---
id: TC-MOB-04
title: Order placed on mobile is recorded in the shared backend
reqs: ["REQ-MOB-01"]
priority: high
type: integration
layer: mobile
mode: deferred
effort: L
risk: high
grade: Verifying that a mobile order with the correct total reaches the shared backend requires the planned mobile app as well as web (no impact data).
---

## Preconditions
User mob.sync.<timestamp>@example.com is registered. Mobile app and web point to the same backend. Run for an order placed from iOS and from Android.

## Steps
1. Log in on the mobile app and place a COD order for 1 unit of Product A. => The confirmation screen shows an order identifier.
2. Log in as the same user at http://localhost. => Login succeeds with the same credentials.
3. Open the order history or order view on web and find the recorded identifier. => The order is listed once, with Product A, quantity 1 and the same total as on mobile.
