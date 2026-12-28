---
id: TC-ORD-04
title: Cancelled order is shown with a neutral heading and its status
reqs: ["REQ-ORD-01"]
priority: high
type: negative
layer: e2e
mode: playwright
effort: S
risk: medium
grade: The neutral heading and cancelled status are deterministic UI states under the REQ-ORD-01 known gap (no impact data).
---

## Preconditions
buyer-a is signed in and has order A1 with status CANCELLED.

## Steps
1. Open the order view for A1. => Order A1 details are displayed.
2. Read the heading. => The heading is neutral and does not contain 'Order confirmed'.
3. Read the status field. => The status is 'CANCELLED'.

## Notes
Known-gap requirement (DRIFT-008). It is expected to fail until the gap is closed.
