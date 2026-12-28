---
id: TC-PLT-09
title: Unknown resources return 404 with the backend error shape
reqs: ["REQ-PLT-05"]
priority: high
type: negative
layer: api
mode: api
effort: M
risk: medium
automation: ["java:GlobalExceptionHandlerWebMvcTest#shouldMapNotFoundExceptionTo404"]
grade: The known-gap 404 shape must be checked on each resource endpoint, which the generic not-found handler test does not establish (no impact data).
---

## Preconditions
User plt05nf-<ts>@example.test is registered and has a token.

## Steps
1. GET /api/v1/products/999999. => 404 with {"message": ...}.
2. PATCH /api/v1/basket/items/999999 with {"quantity":1}. => 404 with {"message": ...}.
3. GET /api/v1/orders/999999. => 404 with {"message": ...}.
4. PATCH /api/v1/addresses/999999 with a complete valid address body. => 404 with {"message": ...}.
5. DELETE /api/v1/wishlist/items/999999. => 404 with {"message": ...}.

## Notes
Known gap DRIFT-020: expected to fail until closed.
