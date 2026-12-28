---
id: TC-JRN-01
title: Journey 1: New user registers, signs out, signs in again and places a Cash on Delivery order
reqs: ["REQ-AUT-06","REQ-AUT-07","REQ-BSK-09","REQ-BSK-02","REQ-CHK-01","REQ-CHK-02","REQ-CHK-04","REQ-CHK-11","REQ-ORD-01"]
priority: critical
type: integration
layer: manual
mode: playwright
effort: M
risk: high
automation: ["e2e:auth.spec.ts#E2E-002 Sign up and sign in (web)","e2e:checkout-account-and-protection.spec.ts#E2E-009..013 Full checkout flow to confirmation; basket cleared"]
grade: The deterministic auth and Cash on Delivery flow is covered in parts by the two e2e tests (no impact data), though their names do not show sign-out and sign-in continuity or the known gaps in REQ-AUT-07, REQ-CHK-01/02/11 and REQ-ORD-01.
---

## Preconditions
Signed out, clean browser session. Unused email explorer+j01-<ts>@example.com.

## Steps
1. Open http://localhost, go to sign-up and register explorer+j01-<ts>@example.com with password Passw0rd!23. => The account is created and the header shows a signed-in state.
2. Sign out using the sign-out control. => The header shows the signed-out state and offers sign-in.
3. Sign in with the same email and password. => Sign-in succeeds and the header shows a signed-in state.
4. Open the product list, note the name and price of the first product and add 1 unit to the basket. => The add is acknowledged without an error.
5. Open the basket. => There is exactly one line with the noted product, quantity 1, the noted unit price and a matching total.
6. Start checkout. => Step 1, Shipping information, is shown.
7. Enter full name 'Alex Tester', phone '+1 555 0100', address '12 Demo Street', city 'Springfield', postal code '12345' and continue. => Step 2, Payment method, is shown.
8. Inspect the payment options, select Cash on Delivery and click 'Continue to review'. => Cash on Delivery is the only option, and step 3, Order review, shows the product, the address, the payment method, subtotal, delivery fee and total.
9. Click Place order. => An order confirmation is shown, and the total it shows, if any, equals the review total.
10. Open the basket. => The basket is empty.

## Notes
Includes known-gap requirements (AUT-07, CHK-01, CHK-02, CHK-11, ORD-01), so failures there may be expected until the gaps are closed. Watch for double submission on Place order, a stale basket badge, layout jumps between steps, missing loading indicators and unclear confirmation wording.
