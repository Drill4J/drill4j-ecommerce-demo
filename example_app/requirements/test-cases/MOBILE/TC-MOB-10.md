---
id: TC-MOB-10
title: Add, persist and remove a wishlist item on a device
reqs: ["REQ-MOB-02"]
priority: medium
type: functional
layer: mobile
mode: deferred
effort: M
risk: medium
grade: Wishlist persistence across app relaunches can only be observed on a device with the planned app (no impact data).
---

## Preconditions
Run on iOS and on Android. New user mob.wish.<timestamp>@example.com is logged in with an empty wishlist.

## Steps
1. Open Product A and add it to the wishlist. => Product A is marked as wishlisted.
2. Open the wishlist. => Exactly one entry, Product A, is shown.
3. Close the app, relaunch it, log in if asked and open the wishlist. => Product A is still listed, if web also retains the wishlist across sessions.
4. Remove Product A from the wishlist. => The wishlist is empty and Product A is no longer marked as wishlisted.

## Notes
Planned (DRIFT-033). Any other wishlist actions on web should be added from the parity checklist.
