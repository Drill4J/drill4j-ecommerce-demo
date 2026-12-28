---
id: TC-WSH-07
title: Adding the same product twice returns 201 and keeps a single entry
reqs: ["REQ-WSH-02"]
priority: high
type: boundary
layer: api
mode: api
effort: S
risk: medium
grade: Idempotent add is a status code and list payload contract that the CRUD happy-path test does not evidently verify (no impact data).
---

## Preconditions
New user wsh.dup.<ts>@example.com has a token and an empty wishlist.

## Steps
1. Send POST /wishlist/items with P-IN. => Status 201.
2. Send GET /wishlist. => Exactly one entry, for P-IN.
3. Send the same POST /wishlist/items request again. => Status 201.
4. Send GET /wishlist. => Still exactly one entry for P-IN.
