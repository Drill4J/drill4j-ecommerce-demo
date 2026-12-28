---
id: TC-JRN-04
title: Journey 4: Window shopper collects a wishlist, moves an item to the basket and orders it
reqs: ["REQ-WSH-01","REQ-WSH-02","REQ-WSH-03","REQ-WSH-04","REQ-PRD-01","REQ-CHK-11","REQ-HOME-03"]
priority: high
type: integration
layer: manual
mode: playwright
effort: L
risk: medium
automation: ["e2e:wishlist.spec.ts#C12 Add to wishlist open list and remove"]
grade: C12 covers adding, listing and removing, but by its name not duplicate adds, persistence across sign-in, move to basket or ordering (no impact data; known gaps REQ-WSH-04 and REQ-CHK-11).
---

## Preconditions
Unused email explorer+j04-<ts>@example.com.

## Steps
1. Register the user and open the wishlist from the site navigation. => An empty wishlist state is shown.
2. Open the details of the first product and add it to the wishlist. => Full product details are shown and the add is acknowledged.
3. Add the same product to the wishlist again. => The wishlist still holds a single entry for it and no raw error appears.
4. Open the second product and add it to the wishlist. => The wishlist lists exactly the two products.
5. Remove the second product from the wishlist. => Only the first product remains.
6. Sign out, sign in again and open the wishlist. => The first product is still listed.
7. Move the item to the basket. => The basket holds 1 unit of the product and the wishlist no longer lists it.
8. Check out to 'Dana Wish', '+1 555 0105', '4 Star Way', 'Springfield', '12345' with Cash on Delivery and place the order. => A confirmation is shown, the basket is empty and order history lists the product.

## Notes
WSH-04 is a known gap. Watch whether the wishlist button reflects that an item is already saved, broken images and whether navigation is consistent from every page.
