---
id: TC-ACC-05
title: Cancel and reorder errors are shown without replacing the orders list
reqs: ["REQ-ACC-01"]
priority: high
type: negative
layer: e2e
mode: playwright
effort: L
risk: medium
grade: Keeping the orders list visible after intercepted cancel and reorder failures is UI behaviour that needs order setup and request interception (REQ-ACC-01 known gap; no impact data).
---

## Preconditions
Signed-in user acc01.err.{ts}@example.com has two orders, at least one cancellable. Cancel and reorder controls are available from the account page. Request interception is available.

## Steps
1. Open /account and record the rows of both orders => Two order rows are shown
2. Intercept the cancel request to return 500, then click Cancel on the cancellable order => An error message is shown on the account page
3. Inspect the orders list => Both rows are still shown with unchanged values
4. Remove that interception, intercept the reorder request to return 500, then click Reorder on an order => An error message is shown on the account page
5. Inspect the orders list => Both rows are still shown with unchanged values

## Notes
Known gap (DRIFT-014). Expected to fail if errors replace the list.
