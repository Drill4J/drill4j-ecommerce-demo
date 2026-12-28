---
id: TC-CHK-31
title: Missing, unknown or foreign address is rejected
reqs: ["REQ-CHK-12"]
priority: critical
type: security
layer: api
mode: api
effort: M
risk: high
grade: Rejecting another user's address is a data-isolation check at the HTTP boundary with no existing coverage by name (no impact data).
---

## Preconditions
User A has 1 x T-40.00. User B owns saved address B1.

## Steps
1. As user A, POST /checkout/preview with neither addressId nor shippingInfo. => 400 'Either addressId or shippingInfo is required'.
2. POST /checkout/preview with a well-formed addressId that does not exist. => 404.
3. POST /checkout/preview with addressId B1. => 404 with none of B1's data in the response.
4. POST /orders with addressId B1 and valid inline shippingInfo. => 404; no fallback to the inline data.
5. GET user A's orders and basket. => No order exists and the basket is unchanged.
