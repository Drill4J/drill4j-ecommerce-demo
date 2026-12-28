---
id: TC-ORD-10
title: Order read APIs reject unauthenticated calls
reqs: ["REQ-ORD-02"]
priority: high
type: security
layer: api
mode: api
effort: S
risk: high
grade: Rejection of missing and invalid tokens is observable at the HTTP boundary (no impact data).
---

## Preconditions
buyer-a has order A1.

## Steps
1. Send GET /orders without a token. => 401 with no order data.
2. Send GET /orders/A1 without a token. => 401 with no order data.
3. Send GET /orders/A1 with the token 'invalid.token.value'. => 401 with no order data.
