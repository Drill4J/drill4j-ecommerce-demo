---
id: TC-WSH-18
title: Failure of the basket add does not remove the wishlist item
reqs: ["REQ-WSH-04"]
priority: high
type: negative
layer: e2e
mode: playwright
effort: M
risk: high
grade: Keeping the wishlist item when the basket add fails protects user data and is verifiable with request interception, with REQ-WSH-04 currently a known gap (no impact data).
---

## Preconditions
New user wsh.addfail.<ts>@example.com is signed in with an empty basket. The wishlist contains P-IN. The test intercepts the add-to-basket request and returns HTTP 500.

## Steps
1. Open /wishlist. => P-IN is listed.
2. Click 'Move to basket' on P-IN. => The add request returns 500 and no wishlist DELETE request is sent.
3. Remove the interception and reload /wishlist. => P-IN is still listed.
4. Open /basket. => The basket is empty.

## Notes
REQ-WSH-04 is known-gap; expected to fail until the gap is closed and waived by the gate. The requirement does not specify first-call failure; this assumes the wishlist item must not be lost.
