---
id: TC-CAT-19
title: Signed-in add from the list adds quantity 1 and updates the header
reqs: ["REQ-CAT-05"]
priority: critical
type: functional
layer: e2e
mode: playwright
effort: M
risk: high
automation: ["e2e:products-and-basket.spec.ts#E2E-006 Add to basket from list as signed-in user; basket shows item and totals"]
grade: E2E-006 covers adding from the list and the basket line, but its name does not confirm the live header count or repeat-add quantity (REQ-CAT-05 known gap).
---

## Preconditions
New user qa.catalog+<timestamp>@example.com is signed in with an empty basket.

## Steps
1. Open http://localhost and click 'Add to basket' on 'Wireless Mouse'. => The header basket count becomes 1 without a manual reload.
2. Click the same button again. => The header basket count becomes 2.
3. Open the basket. => It contains one line for 'Wireless Mouse' with quantity 2.

## Notes
Known-gap requirement (DRIFT-005): tests the target behaviour and is expected to fail until the gap is closed.
