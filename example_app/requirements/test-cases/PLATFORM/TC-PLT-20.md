---
id: TC-PLT-20
title: Checkout and address forms show validation and server errors inside the form
reqs: ["REQ-PLT-11"]
priority: high
type: ui
layer: e2e
mode: playwright
effort: M
risk: high
grade: In-form validation and stubbed server errors on address and checkout forms are deterministic browser checks for a known gap on the order path (no impact data).
---

## Preconditions
User plt11c-<ts>@example.test is signed in with 1 unit of product 1 in the basket. The browser can stub API responses.

## Steps
1. Submit the address form with all fields empty. => Validation error text is visible inside the address form container.
2. Stub the address save to return 500 {"message":"Address failed"} and submit valid address data. => 'Address failed' is visible inside the address form container.
3. Submit the checkout form with all required fields empty. => Validation error text is visible inside the checkout form container.
4. Stub POST /api/v1/orders to return 500 {"message":"Order failed"} and submit valid checkout data. => 'Order failed' is visible inside the checkout form container.

## Notes
Known gap DRIFT-027: expected to fail until closed.
