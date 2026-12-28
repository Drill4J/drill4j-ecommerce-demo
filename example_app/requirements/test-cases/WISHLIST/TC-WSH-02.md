---
id: TC-WSH-02
title: Wishlist API rejects requests without a valid token
reqs: ["REQ-WSH-01"]
priority: critical
type: security
layer: api
mode: api
effort: S
risk: high
grade: Rejecting missing or invalid tokens is an auth contract fully observable as 401 responses at the HTTP boundary (no impact data).
---

## Preconditions
Product P-IN exists.

## Steps
1. Send GET /wishlist with no Authorization header. => Status 401 and no wishlist data in the body.
2. Send POST /wishlist/items with {"productId": <P-IN id>} and no Authorization header. => Status 401.
3. Send DELETE /wishlist/items/<P-IN id> with no Authorization header. => Status 401.
4. Send GET /wishlist with 'Authorization: Bearer invalid-token-<ts>'. => Status 401 and no wishlist data in the body.
