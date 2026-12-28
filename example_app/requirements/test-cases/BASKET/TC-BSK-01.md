---
id: TC-BSK-01
title: Signed-out visit to /basket redirects to sign-in and returns to the basket
reqs: ["REQ-BSK-01"]
priority: critical
type: security
layer: e2e
mode: playwright
effort: S
risk: high
automation: ["e2e:checkout-account-and-protection.spec.ts#E2E-016 Protected routes redirect to sign-in when signed out (basket + account)","e2e:home-navigation.spec.ts#E2E-001 Home renders, featured products, navigation, and basket redirects when signed out"]
grade: The auth redirect is a browser behaviour covered by existing tests, though their names do not show that the return to /basket after sign-in is checked; no impact data.
---

## Preconditions
User bsk01.<timestamp>@example.com is registered. The browser has no session.

## Steps
1. Open http://localhost/basket => The URL path becomes /signin and no basket content is shown.
2. Enter bsk01.<timestamp>@example.com and 'Passw0rd!123', then submit the sign-in form => Sign-in succeeds and the URL path is /basket.
3. Inspect the page => The basket view shows 'Your basket is empty.'
