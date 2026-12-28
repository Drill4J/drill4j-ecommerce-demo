---
id: TC-ORD-03
title: Confirmation route requires sign-in
reqs: ["REQ-ORD-01"]
priority: high
type: security
layer: e2e
mode: playwright
effort: S
risk: high
grade: The sign-in guard on the confirmation route is browser behaviour that the basket and account protection test does not name, and REQ-ORD-01 is a known gap (no impact data).
---

## Preconditions
buyer-a has one order, its id recorded as A1. The browser is signed out.

## Steps
1. Open http://localhost/order-confirmation/A1 directly. => The sign-in page is shown.
2. Inspect the page content. => No items, total or shipping data of order A1 are shown.
3. Reload the page while still signed out. => Order data is still not shown and sign-in is still required.

## Notes
Known-gap requirement (DRIFT-008). It may fail until the gap is closed.
