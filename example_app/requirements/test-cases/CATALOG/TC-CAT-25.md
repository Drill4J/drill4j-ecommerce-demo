---
id: TC-CAT-25
title: Chosen quantity is added from the details page
reqs: ["REQ-PRD-02"]
priority: critical
type: functional
layer: e2e
mode: playwright
effort: M
risk: high
automation: ["e2e:products-and-basket.spec.ts#E2E-007 Product details: set quantity and add to basket","e2e:products-and-basket.spec.ts#C2 Add valid quantity within stock from product details"]
grade: E2E-007 and C2 cover adding a chosen quantity from details, though their names do not confirm the header count (REQ-PRD-02 known gap).
---

## Preconditions
New user qa.catalog+<timestamp>@example.com is signed in with an empty basket; p-1001 has at least 3 units in stock.

## Steps
1. Open http://localhost/products/p-1001. => A quantity field and an enabled Add control are shown.
2. Set quantity to 3 and click Add to basket. => The header basket count becomes 3.
3. Open the basket. => It contains 'Wireless Mouse' with quantity 3.

## Notes
Known-gap requirement (DRIFT-005, DRIFT-012): tests the target behaviour and is expected to fail until the gaps are closed.
