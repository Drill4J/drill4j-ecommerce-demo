---
id: TC-WSH-08
title: Adding an unknown product returns 404
reqs: ["REQ-WSH-02"]
priority: medium
type: negative
layer: api
mode: api
effort: S
risk: medium
grade: Mapping an unknown product to 404 on the wishlist endpoint is HTTP error behaviour with no wishlist-specific test listed (no impact data).
---

## Preconditions
New user wsh.unknown.<ts>@example.com has a token and an empty wishlist.

## Steps
1. Send GET /products/999999999. => Status 404, confirming the id is unused.
2. Send POST /wishlist/items with {"productId": 999999999}. => Status 404.
3. Send GET /wishlist. => Status 200 and the list is empty.

## Notes
Step 1 assumes a product lookup at GET /products/{id}.
