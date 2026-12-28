---
id: TC-WSH-12
title: Removing items updates the list and ends in the empty state
reqs: ["REQ-WSH-03"]
priority: high
type: functional
layer: e2e
mode: playwright
effort: M
risk: medium
automation: ["e2e:wishlist.spec.ts#C12 Add to wishlist open list and remove"]
grade: C12 covers removal through the UI, though its name does not show that two-item removal, reload persistence or the empty state is checked (no impact data).
---

## Preconditions
New user wsh.remove.<ts>@example.com is signed in. P-IN and P-IN2 are in the wishlist.

## Steps
1. Open /wishlist. => P-IN and P-IN2 are listed.
2. Click Remove on the P-IN entry. => P-IN disappears and P-IN2 remains.
3. Reload the page. => Only P-IN2 is listed.
4. Click Remove on the P-IN2 entry. => 'Your wishlist is empty.' is shown.
5. Reload the page. => 'Your wishlist is empty.' is still shown.
