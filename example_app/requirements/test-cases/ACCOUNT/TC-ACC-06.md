---
id: TC-ACC-06
title: Address and password errors are shown without replacing the orders list
reqs: ["REQ-ACC-01","REQ-ACC-03"]
priority: high
type: negative
layer: e2e
mode: playwright
effort: L
risk: medium
grade: Address and password error messages alongside an unchanged orders list can only be asserted in the browser with order setup and interception (REQ-ACC-01 and REQ-ACC-03 known gaps; no impact data).
---

## Preconditions
Signed-in user acc01.form.{ts}@example.com, password Passw0rd!2026, has one order. Request interception is available.

## Steps
1. Open /account and record the order row => One order row is shown
2. Intercept the create-address request to return 500, then submit fullName 'Ann Test', street '1 Main St', city 'Springfield', postalCode '12345', country 'US' => An error message is shown for the address action
3. Inspect the orders list => The order row is still shown unchanged
4. Submit the change-password form with current 'Wrong0ne!2026' and new 'N3wPassw0rd!2026' => 'Current password is incorrect' is shown and the user stays signed in on /account
5. Inspect the orders list => The order row is still shown unchanged

## Notes
Both requirements are known gaps (DRIFT-014, DRIFT-028). May fail until closed.
