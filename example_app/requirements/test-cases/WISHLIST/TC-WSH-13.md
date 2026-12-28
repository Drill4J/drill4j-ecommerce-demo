---
id: TC-WSH-13
title: API delete returns 204 for a present item and 404 for an absent one
reqs: ["REQ-WSH-03"]
priority: high
type: negative
layer: api
mode: api
effort: S
risk: medium
automation: ["java:WishlistControllerWebMvcTest#wishlistCrudHappyPathShouldSucceed"]
grade: The CRUD happy-path test covers deleting a present item, but its name does not show coverage of the 404 responses for absent items (no impact data).
---

## Preconditions
New user wsh.delete.<ts>@example.com has a token. The wishlist contains only P-IN.

## Steps
1. Send DELETE /wishlist/items/<P-IN2 id>, a product that was never added. => Status 404.
2. Send DELETE /wishlist/items/<P-IN id>. => Status 204 with an empty body.
3. Send GET /wishlist. => Status 200 and the list is empty.
4. Send DELETE /wishlist/items/<P-IN id> again. => Status 404.
