---
id: TC-WSH-17
title: Failure of the wishlist removal during move to basket is shown to the user
reqs: ["REQ-WSH-04"]
priority: high
type: negative
layer: e2e
mode: playwright
effort: L
risk: high
grade: A partial failure can leave the item in both basket and wishlist, so it needs request interception and a visible-error check against the known-gap REQ-WSH-04 (no impact data).
---

## Preconditions
New user wsh.partial.<ts>@example.com is signed in with an empty basket. The wishlist contains P-IN. The test intercepts DELETE /wishlist/items/* and returns HTTP 500.

## Steps
1. Open /wishlist. => P-IN is listed.
2. Click 'Move to basket' on P-IN. => The add-to-basket request succeeds, the delete request returns 500, and a visible error tells the user the operation did not complete.
3. Open /basket. => P-IN is present with quantity 1.
4. Remove the interception and reload /wishlist. => P-IN is still listed.

## Notes
REQ-WSH-04 is known-gap; expected to fail until the gap is closed and waived by the gate. The error wording is unspecified.
