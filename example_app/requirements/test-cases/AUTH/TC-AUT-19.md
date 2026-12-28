---
id: TC-AUT-19
title: Sign out deletes the cookie and clears the basket view
reqs: ["REQ-AUT-07"]
priority: critical
type: functional
layer: e2e
mode: playwright
effort: M
risk: high
grade: Cookie removal and clearing of the signed-out user's basket view are browser behaviour in known gap REQ-AUT-07 (no impact data).
---

## Preconditions
User out.<ts>@example.com is signed in with one product in the basket.

## Steps
1. Open /basket => The added product is listed
2. Click 'Sign out' => The header shows 'Sign in' and no longer shows the email
3. Inspect the browser cookies => The access_token cookie is absent
4. Check the current view and header basket indicator => No basket items or item count from the signed-out user are shown
5. Reload the page and open /basket => Redirected to /signin with no basket contents shown

## Notes
REQ-AUT-07 is a known gap. Expected to fail until the gap is closed.
