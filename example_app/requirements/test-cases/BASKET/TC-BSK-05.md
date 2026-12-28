---
id: TC-BSK-05
title: A new user's API basket is empty
reqs: ["REQ-BSK-02"]
priority: high
type: boundary
layer: api
mode: api
effort: S
risk: medium
grade: The empty payload for a new user is observed at the HTTP boundary, and the existing GET payload test does not clearly verify the empty state; no impact data.
---

## Preconditions
New user bsk02.new.<timestamp>@example.com with token T.

## Steps
1. GET /basket with token T => 200.
2. Inspect items => items is [].
3. Inspect the totals => totalItems is 0 and subtotal is 0.
