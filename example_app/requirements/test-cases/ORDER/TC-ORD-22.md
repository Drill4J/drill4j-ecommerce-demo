---
id: TC-ORD-22
title: The reorder failure message is shown on Account
reqs: ["REQ-ORD-04"]
priority: medium
type: ui
layer: e2e
mode: playwright
effort: M
risk: low
grade: The failure message and preserved list are visible only on Account and need out-of-stock setup, with REQ-ORD-04 a known gap (no impact data).
---

## Preconditions
buyer-a is signed in with an empty basket. Order A1 contains only 1 x P2, and P2 stock is now 0.

## Steps
1. Open Account and click reorder for A1. => 'No items available to reorder' is shown on Account.
2. Inspect the orders list. => A1 and the rest of the list remain visible.
3. Open the basket. => The basket is empty.

## Notes
Known-gap requirement (DRIFT-002, DRIFT-024). It may fail until the gaps are closed.
