---
id: TC-ACC-03
title: View opens the selected order's page
reqs: ["REQ-ACC-01"]
priority: high
type: ui
layer: e2e
mode: playwright
effort: M
risk: medium
grade: Opening the selected order from its View control is a navigation flow observable only in the browser, after setting up two orders (REQ-ACC-01 known gap; no impact data).
---

## Preconditions
User acc01.view.{ts}@example.com, password Passw0rd!2026, has two orders with different totals.

## Steps
1. Sign in and open http://localhost/account => Both orders are listed, each with a View control
2. Click View on the second order => The order page opens and shows the second order's id
3. Compare the order page with the list values recorded before clicking => The total and status match the second order

## Notes
Known gap (DRIFT-014). May fail until closed.
