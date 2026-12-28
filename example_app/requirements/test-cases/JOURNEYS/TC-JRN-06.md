---
id: TC-JRN-06
title: Journey 6: Two users share a browser and never see each other's basket, wishlist or orders
reqs: ["REQ-BSK-07","REQ-AUT-07","REQ-AUT-06","REQ-WSH-01","REQ-ORD-02","REQ-BSK-01"]
priority: critical
type: integration
layer: manual
mode: manual-exploratory
effort: L
risk: high
grade: Data leaking or flashing between users without a reload is a timing-sensitive isolation risk (no impact data; known gaps REQ-BSK-07 and REQ-AUT-07) that E2E-015 covers only in part.
---

## Preconditions
Unused emails explorer+j06a-<ts>@example.com (user A) and explorer+j06b-<ts>@example.com (user B). One browser tab.

## Steps
1. Register user A, add the second product to the wishlist, then order 2 units of the first product to 'Ann A', '+1 555 0111', '1 A Street', 'Springfield', '12345'. => The order is confirmed and listed in A's history.
2. As user A, add 3 units of the first product to the basket. => The basket shows that line with quantity 3.
3. Sign out. => No basket count, basket lines or personal data remain visible.
4. Without reloading, register user B and open the basket. => B's basket is empty and no line or count from A flashes on screen.
5. Open B's wishlist and order history. => Both are empty.
6. Enter the URL of user A's order, copied earlier, if the app has order URLs. => A's order is not shown to B.
7. Add 1 unit of the second product to B's basket, sign out and sign in as user A without reloading. => A's basket holds exactly 3 units of the first product and no line from B.
8. Sign out and sign in as user B. => B's basket holds exactly 1 unit of the second product.

## Notes
Watch closely for momentary stale content after switching users, the header badge and browser Back after sign-out. Repeat once with two tabs and record what the stale tab allows.
