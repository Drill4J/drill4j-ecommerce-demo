---
id: TC-WSH-15
title: Moving a product already in the basket increases its quantity by 1
reqs: ["REQ-WSH-04"]
priority: medium
type: boundary
layer: e2e
mode: playwright
effort: M
risk: high
grade: The quantity increment affects the order total and is visible on the basket page, with REQ-WSH-04 currently a known gap (no impact data).
---

## Preconditions
New user wsh.merge.<ts>@example.com is signed in. The basket holds P-IN with quantity 2, stock of P-IN is at least 3, and P-IN is in the wishlist.

## Steps
1. Open /wishlist. => P-IN is listed with an enabled 'Move to basket' control.
2. Click 'Move to basket' on P-IN. => 'Your wishlist is empty.' is shown.
3. Open /basket. => There is one P-IN line with quantity 3.

## Notes
REQ-WSH-04 is known-gap; expected to fail until the gap is closed and waived by the gate. The merge behaviour is an assumption.
