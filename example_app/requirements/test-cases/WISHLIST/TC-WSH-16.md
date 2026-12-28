---
id: TC-WSH-16
title: Move to basket is disabled for an out-of-stock item
reqs: ["REQ-WSH-04"]
priority: high
type: negative
layer: e2e
mode: playwright
effort: M
risk: medium
grade: The disabled state and absence of requests are deterministically checkable in the browser, with REQ-WSH-04 currently a known gap (no impact data).
---

## Preconditions
New user wsh.disabled.<ts>@example.com is signed in with an empty basket. The wishlist contains P-OUT and P-IN.

## Steps
1. Open /wishlist. => 'Move to basket' is disabled on P-OUT and enabled on P-IN.
2. Attempt to click 'Move to basket' on P-OUT. => No add-to-basket or wishlist-delete request is sent, and P-OUT remains listed.
3. Open /basket. => The basket is empty.

## Notes
REQ-WSH-04 is known-gap; expected to fail until the gap is closed and waived by the gate.
