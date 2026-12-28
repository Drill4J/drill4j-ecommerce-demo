---
id: TC-BSK-03
title: All basket API endpoints reject an invalid Bearer token
reqs: ["REQ-BSK-01"]
priority: critical
type: security
layer: api
mode: api
effort: S
risk: high
grade: Rejecting an invalid token with 401 is an auth check at the HTTP boundary; no impact data.
---

## Preconditions
Header 'Authorization: Bearer invalid.token.value' is sent with every request.

## Steps
1. GET /basket => 401.
2. POST /basket/items with {"productId": P1, "quantity": 1} => 401.
3. PATCH /basket/items/{P1} with {"quantity": 2} => 401.
4. DELETE /basket/items/{P1} => 401.
