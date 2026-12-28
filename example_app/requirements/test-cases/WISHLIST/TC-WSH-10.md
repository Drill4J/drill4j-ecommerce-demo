---
id: TC-WSH-10
title: Out-of-stock product can be wishlisted
reqs: ["REQ-WSH-02","REQ-WSH-03"]
priority: high
type: boundary
layer: e2e
mode: playwright
effort: S
risk: medium
automation: ["e2e:WISHLIST-2.spec.ts#TC-WSH-10 Out-of-stock product can be wishlisted"]
grade: The enabled control on an out-of-stock product and the stock text in the wishlist are user-visible UI states (no impact data).
---

## Preconditions
New user wsh.oos.<ts>@example.com is signed in with an empty wishlist. P-OUT has zero stock.

## Steps
1. Open the product details page of P-OUT. => The page shows the product as out of stock and the add-to-wishlist control is enabled.
2. Click the add-to-wishlist control. => 'Added to wishlist' is shown.
3. Open /wishlist. => P-OUT is listed with its out-of-stock text.
