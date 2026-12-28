---
id: TC-CHK-18
title: SAVE20MIN threshold, expired and unknown codes are rejected
reqs: ["REQ-CHK-07"]
priority: high
type: boundary
layer: api
mode: api
effort: M
risk: high
grade: Rejection messages and the absence of an order are HTTP-level money behaviour for the REQ-CHK-07 known gap (no impact data).
---

## Preconditions
Authenticated user with 1 x T-99.99.

## Steps
1. POST /checkout/preview with promoCode 'SAVE20MIN'. => 400 with a message containing 'requires minimum subtotal'.
2. POST /checkout/preview with 'EXPIRED10'. => 400 'Promo code has expired'.
3. POST /checkout/preview with 'NOPE123'. => 400 'Invalid promo code: NOPE123'.
4. POST /orders with valid shipping and 'EXPIRED10'. => 400 'Promo code has expired'.
5. GET the orders and basket. => No order exists and the basket still has 1 x T-99.99.

## Notes
Known-gap requirement.
