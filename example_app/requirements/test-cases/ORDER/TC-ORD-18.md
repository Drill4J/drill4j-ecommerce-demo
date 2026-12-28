---
id: TC-ORD-18
title: Reorder merges in-stock lines into the existing basket
reqs: ["REQ-ORD-04"]
priority: critical
type: functional
layer: e2e
mode: playwright
effort: M
risk: medium
automation: ["e2e:checkout-account-and-protection.spec.ts#C8 Reorder in-stock order updates basket","java:OrderServiceTest#reorderShouldAddAllInStockLinesToBasket","java:OrderControllerWebMvcTest#reorderOrderShouldReturnBasketWithLines"]
grade: Existing tests cover in-stock reorder, though their titles do not show merging with a prepopulated basket as required by the REQ-ORD-04 known gap (no impact data).
---

## Preconditions
buyer-a is signed in. Past order A1 has 2 x P1 and 1 x P2. The basket now holds 1 x P1 and 1 x P3. All three products have stock of at least 10.

## Steps
1. Open Account and locate A1. => A reorder action is available for A1.
2. Click reorder for A1. => A success result message is shown on Account.
3. Open the basket. => It holds 3 x P1, 1 x P2 and 1 x P3, with no duplicate lines.
4. Reload the basket page. => The same quantities are shown.

## Notes
REQ-ORD-04 is known-gap (DRIFT-002, DRIFT-024). It may fail until the gaps are closed.
