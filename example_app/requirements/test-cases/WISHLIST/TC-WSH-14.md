---
id: TC-WSH-14
title: Move to basket adds quantity 1 and removes the item from the wishlist
reqs: ["REQ-WSH-04"]
priority: critical
type: functional
layer: e2e
mode: playwright
effort: M
risk: high
grade: Move to basket is a critical cross-page flow affecting what the user may buy, and REQ-WSH-04 is a known gap, so the target behaviour may currently fail (no impact data).
---

## Preconditions
New user wsh.move.<ts>@example.com is signed in with an empty basket. The wishlist contains P-IN and P-IN2.

## Steps
1. Open /wishlist. => P-IN and P-IN2 each have an enabled 'Move to basket' control.
2. Click 'Move to basket' on P-IN. => P-IN disappears from the wishlist and P-IN2 remains.
3. Open /basket. => There is exactly one line, P-IN with quantity 1.
4. Open /wishlist and reload the page. => Only P-IN2 is listed.

## Notes
REQ-WSH-04 is known-gap (DRIFT-026, DRIFT-012). This tests the target behaviour and is expected to fail until the gap is closed; the gate must waive it explicitly.
