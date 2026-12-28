---
id: TC-ORD-02
title: Continue shopping leads to the product list
reqs: ["REQ-ORD-01"]
priority: medium
type: ui
layer: e2e
mode: playwright
effort: S
risk: low
grade: A deterministic click and URL check on the confirmation view, affected by the REQ-ORD-01 known gap (no impact data).
---

## Preconditions
buyer-a is signed in and has just placed an order for 1 x P1. The confirmation view is open.

## Steps
1. Locate the 'Continue shopping' control. => The control is visible and enabled.
2. Click 'Continue shopping'. => The browser URL path is /products.
3. Inspect the page. => The product list is displayed.

## Notes
Known-gap requirement (DRIFT-008). It may fail until the gap is closed.
