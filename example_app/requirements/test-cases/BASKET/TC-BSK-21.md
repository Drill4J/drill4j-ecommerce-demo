---
id: TC-BSK-21
title: API baskets are isolated between users
reqs: ["REQ-BSK-07"]
priority: critical
type: security
layer: api
mode: api
effort: M
risk: high
grade: Known gap: cross-user GET, PATCH and DELETE isolation needs direct API checks that the UI-level E2E-015 does not clearly provide; no impact data.
---

## Preconditions
New users bsk07.a.<timestamp>@example.com (token TA) and bsk07.b.<timestamp>@example.com (token TB).

## Steps
1. With TA, POST /basket/items with P1 quantity 2 => 201 with P1 quantity 2.
2. With TB, GET /basket => items is [] and totalItems is 0.
3. With TB, PATCH /basket/items/{P1} with {"quantity": 5} => 404.
4. With TB, DELETE /basket/items/{P1} => 404.
5. With TA, GET /basket => P1 is still present with quantity 2.

## Notes
REQ-BSK-07 is a known gap (DRIFT-004). This checks the target isolation behaviour and is covered by the requirement's gap status.
