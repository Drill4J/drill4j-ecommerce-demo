---
id: TC-WSH-03
title: A user cannot see or remove another user's wishlist items through the API
reqs: ["REQ-WSH-01"]
priority: critical
type: security
layer: api
mode: api
effort: M
risk: high
grade: Isolation between two users' wishlists is best asserted directly through authenticated API calls (no impact data).
---

## Preconditions
Users wsh.owner.<ts>@example.com (A) and wsh.other.<ts>@example.com (B) are registered and have tokens. Both wishlists are empty.

## Steps
1. As A, send POST /wishlist/items with P-IN. => Status 201.
2. As B, send GET /wishlist. => Status 200 and the list is empty.
3. As B, send DELETE /wishlist/items/<P-IN id>. => Status 404.
4. As B, send POST /wishlist/items with P-IN2. => Status 201.
5. As A, send GET /wishlist. => The list contains exactly P-IN and does not contain P-IN2.
6. As B, send GET /wishlist. => The list contains exactly P-IN2.
