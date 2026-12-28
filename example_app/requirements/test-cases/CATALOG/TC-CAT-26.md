---
id: TC-CAT-26
title: Quantity below 1 is clamped to 1
reqs: ["REQ-PRD-02"]
priority: high
type: boundary
layer: e2e
mode: playwright
effort: M
risk: medium
grade: Clamping the quantity field on blur is browser behaviour under the REQ-PRD-02 known gap.
---

## Preconditions
New signed-in user with an empty basket.

## Steps
1. Open http://localhost/products/p-1001, enter 0 as quantity and move focus away. => The quantity field shows 1.
2. Enter -3 and move focus away. => The quantity field shows 1.
3. Click Add to basket. => The header basket count becomes 1.
4. Open the basket. => 'Wireless Mouse' has quantity 1.

## Notes
Known-gap requirement (DRIFT-005, DRIFT-012): tests the target behaviour and is expected to fail until the gaps are closed.
