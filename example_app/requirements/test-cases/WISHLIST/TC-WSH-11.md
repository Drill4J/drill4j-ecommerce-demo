---
id: TC-WSH-11
title: Wishlist lists each item with name link, category, price and stock text
reqs: ["REQ-WSH-03"]
priority: high
type: ui
layer: e2e
mode: playwright
effort: M
risk: medium
automation: ["e2e:WISHLIST-2.spec.ts#TC-WSH-11 Wishlist lists each item with name link, category, price and stock text"]
grade: Rendering of name link, category, price and stock text, plus link navigation, must be verified in the browser against catalog data (no impact data).
---

## Preconditions
New user wsh.list.<ts>@example.com is signed in. P-IN and P-OUT were added to the wishlist through the API.

## Steps
1. Open /wishlist. => Exactly two entries are listed, P-IN and P-OUT.
2. Compare the P-IN entry with the catalog data. => Its name is a link, and its category, price and in-stock text match the catalog.
3. Compare the P-OUT entry with the catalog data. => Its name is a link, and its category, price and out-of-stock text match the catalog.
4. Click the P-IN name link. => The product details page of P-IN opens.
