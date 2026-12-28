---
id: TC-BSK-02
title: All basket API endpoints reject a missing Bearer token
reqs: ["REQ-BSK-01"]
priority: critical
type: security
layer: api
mode: api
effort: S
risk: high
grade: Rejecting a missing token with 401 on all four endpoints is an auth check at the HTTP boundary; no impact data.
---

## Preconditions
No Authorization header is sent.

## Steps
1. GET /basket => 401, and no basket data in the body.
2. POST /basket/items with {"productId": P1, "quantity": 1} => 401.
3. PATCH /basket/items/{P1} with {"quantity": 2} => 401.
4. DELETE /basket/items/{P1} => 401.
