---
id: TC-ORD-06
title: Viewing another user's order shows an error and no data
reqs: ["REQ-ORD-01"]
priority: critical
type: security
layer: e2e
mode: playwright
effort: M
risk: high
grade: This checks that the UI leaks no foreign order data on a direct URL, which the user-scoping list test does not clearly cover, and REQ-ORD-01 is a known gap (no impact data).
---

## Preconditions
buyer-a has order A1 shipped to 'Alex Test'. buyer-b is signed in.

## Steps
1. As buyer-b, open http://localhost/order-confirmation/A1. => An error message is shown.
2. Inspect the page. => No items, total or 'Alex Test' shipping data are shown.
3. Read the heading. => 'Order confirmed' is not shown.

## Notes
Known-gap requirement (DRIFT-008). It may fail until the gap is closed.
