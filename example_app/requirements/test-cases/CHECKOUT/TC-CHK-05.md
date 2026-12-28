---
id: TC-CHK-05
title: API names each blank shipping field in a 400 response
reqs: ["REQ-CHK-02"]
priority: critical
type: negative
layer: api
mode: api
effort: M
risk: medium
grade: Field-naming 400 responses on preview and order are HTTP behaviour (REQ-CHK-02 known gap), and the generic exception-handler test does not verify blank shipping fields (no impact data).
---

## Preconditions
Authenticated user with 1 x T-40.00.

## Steps
1. POST /checkout/preview with all five shippingInfo fields set to '   '. => 400 and the response names all five fields.
2. POST /checkout/preview with only city '' and postalCode '   '. => 400 naming city and postal code, and no other field.
3. POST /orders with all five fields set to '   '. => 400 naming all five fields.
4. POST /orders with the phone property omitted and the other fields valid. => 400 naming phone.
5. GET the user's orders and basket. => No order exists and the basket still has 1 x T-40.00.

## Notes
Known-gap requirement. Expected to fail until the gap is closed.
