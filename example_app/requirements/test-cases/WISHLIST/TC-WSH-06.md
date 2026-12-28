---
id: TC-WSH-06
title: Signed-in user adds a product from the product details page
reqs: ["REQ-WSH-02"]
priority: critical
type: functional
layer: e2e
mode: playwright
effort: S
risk: medium
automation: ["e2e:wishlist.spec.ts#C12 Add to wishlist open list and remove"]
grade: C12 covers adding and seeing the item in the list, though its name does not show that the success message or persistence after reload is checked (no impact data).
---

## Preconditions
New user wsh.add.<ts>@example.com is signed in with an empty wishlist.

## Steps
1. Open the product details page of P-IN. => The page shows P-IN and an add-to-wishlist control.
2. Click the add-to-wishlist control. => 'Added to wishlist' is shown.
3. Open /wishlist. => Exactly one entry is listed, for P-IN.
4. Reload the page. => The P-IN entry is still listed.
