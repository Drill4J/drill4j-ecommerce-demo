---
id: TC-WSH-09
title: Wishlist add logic handles new, duplicate, out-of-stock and unknown products
reqs: ["REQ-WSH-02"]
priority: medium
type: functional
layer: unit
mode: unit
effort: S
risk: medium
automation: ["java:WishlistServiceTest#addListRemoveShouldManageUserWishlist"]
grade: The service test covers basic add and list, but its name does not show coverage of duplicate, second-product or unknown-product handling (no impact data).
---

## Preconditions
Wishlist add logic runs against an empty in-memory or stubbed store for user id U1. The product lookup knows in-stock product 101 and out-of-stock product 102, but not 999.

## Steps
1. Add product 101 for U1. => The call succeeds and U1 has one entry, for 101.
2. Add product 101 for U1 again. => The call succeeds and U1 still has one entry for 101.
3. Add product 102 for U1. => The call succeeds and U1 has entries for 101 and 102.
4. Add product 999 for U1. => A not-found result is returned and U1 still has only 101 and 102.
