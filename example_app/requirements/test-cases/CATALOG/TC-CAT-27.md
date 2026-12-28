---
id: TC-CAT-27
title: Add control is disabled and labelled for an out-of-stock product
reqs: ["REQ-PRD-02"]
priority: high
type: negative
layer: e2e
mode: playwright
effort: S
risk: medium
grade: The disabled and labelled control is UI-only (REQ-PRD-02 known gap), and the service out-of-stock test does not observe it.
---

## Preconditions
New signed-in user with an empty basket.

## Steps
1. Open http://localhost/products/p-1009. => The Add control is disabled.
2. Read the Add control's label. => It indicates 'Out of stock'.
3. Attempt to click the control, then open the basket. => The basket is still empty.

## Notes
Known-gap requirement (DRIFT-005, DRIFT-012): tests the target behaviour and is expected to fail until the gaps are closed.
