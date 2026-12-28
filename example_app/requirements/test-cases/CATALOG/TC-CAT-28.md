---
id: TC-CAT-28
title: Quantity above available stock shows the rejection message
reqs: ["REQ-PRD-02"]
priority: high
type: negative
layer: e2e
mode: playwright
effort: M
risk: high
grade: The visible stock rejection and unchanged basket after ordering 9999 units are not covered by any existing test (REQ-PRD-02 known gap).
---

## Preconditions
New signed-in user with an empty basket; p-1001 stock is below 9999.

## Steps
1. Open http://localhost/products/p-1001 and enter 9999 as quantity. => The field accepts the integer 9999.
2. Click Add to basket. => A visible stock rejection message is shown.
3. Check the header and open the basket. => The count is unchanged and the basket is empty.

## Notes
Known-gap requirement (DRIFT-005, DRIFT-012): tests the target behaviour and is expected to fail until the gaps are closed.
