---
id: TC-CHK-12
title: API never records a non-COD payment method
reqs: ["REQ-CHK-04"]
priority: high
type: security
layer: api
mode: api
effort: S
risk: high
grade: Tampered payment methods can only be sent at the HTTP boundary (no impact data).
---

## Preconditions
Authenticated user with 1 x T-40.00.

## Steps
1. POST /checkout/preview with valid shipping and paymentMethod 'CREDIT_CARD'. => Either 400, or 200 with paymentMethod CASH_ON_DELIVERY.
2. POST /orders with valid shipping and paymentMethod 'CREDIT_CARD'. => Either 400 with no order, or 201 with payment CASH_ON_DELIVERY.
3. GET the user's orders. => No order has a payment method other than CASH_ON_DELIVERY.
