---
id: TC-BSK-26
title: Proceed to checkout opens /checkout from a non-empty basket
reqs: ["REQ-BSK-09"]
priority: critical
type: functional
layer: e2e
mode: playwright
effort: S
risk: high
automation: ["e2e:checkout-account-and-protection.spec.ts#E2E-009..013 Full checkout flow to confirmation; basket cleared","e2e:checkout-account-and-protection.spec.ts#C3 Checkout with in-stock basket places COD order"]
grade: Entering checkout from a non-empty basket is a UI step included in the existing checkout flows; no impact data.
---

## Preconditions
User bsk09.<timestamp>@example.com is signed in with P1 quantity 1.

## Steps
1. Open /basket => The P1 line and the 'Proceed to checkout' control are visible.
2. Click 'Proceed to checkout' => The URL path is /checkout.
3. Inspect the page => The checkout view is displayed without an error.
