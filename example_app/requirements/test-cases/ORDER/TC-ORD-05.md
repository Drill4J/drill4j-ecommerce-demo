---
id: TC-ORD-05
title: Older order is shown with a neutral heading
reqs: ["REQ-ORD-01"]
priority: medium
type: functional
layer: e2e
mode: playwright
effort: M
risk: low
grade: The heading for an older order is visible only in the UI and needs a seeded older order, with REQ-ORD-01 a known gap (no impact data).
---

## Preconditions
buyer-a is signed in. Order A1 (PLACED_COD) is backdated by 48 hours and a newer order A2 exists.

## Steps
1. Open the order view for A1. => Order A1 details are displayed.
2. Read the heading. => The heading is neutral and does not contain 'Order confirmed'.
3. Read the status field. => The status is 'PLACED_COD'.

## Notes
Assumes 'older' means both backdated and not the latest order (see gaps). Known-gap requirement (DRIFT-008).
