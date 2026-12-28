---
id: TC-CAT-18
title: Signed-out add from the list redirects to sign-in
reqs: ["REQ-CAT-05"]
priority: critical
type: security
layer: e2e
mode: playwright
effort: S
risk: high
automation: ["e2e:products-and-basket.spec.ts#E2E-005 Add to basket from list requires auth (redirect to sign in)"]
grade: E2E-005 covers the auth redirect, but its name does not confirm the empty basket after sign-in, and the REQ-CAT-05 known gap still applies.
---

## Preconditions
User is signed out with cleared browser storage.

## Steps
1. Open http://localhost. => The product list is shown.
2. Click 'Add to basket' on 'Wireless Mouse'. => The URL path is /signin and the sign-in form is shown.
3. Register and sign in as qa.catalog+<timestamp>@example.com, then check the header. => The basket count is 0 or empty; the signed-out click added nothing.

## Notes
Known-gap requirement (DRIFT-005): tests the target behaviour and is expected to fail until the gap is closed.
