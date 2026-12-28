---
id: TC-ORD-07
title: GET /orders lists only the caller's orders, oldest first, including cancelled ones
reqs: ["REQ-ORD-02"]
priority: critical
type: functional
layer: api
mode: api
effort: M
risk: high
grade: Per-user filtering, ordering and inclusion of cancelled orders are best asserted on the GET /orders payload (no impact data).
---

## Preconditions
New users buyer-a and buyer-b. buyer-a places A1, A2, A3 in that order, at least 1 s apart, and cancels A2. buyer-b places B1.

## Steps
1. Send GET /orders with buyer-a's token. => 200 with exactly three orders.
2. Check the order of ids in the response. => The ids are A1, A2, A3.
3. Check the status of A2. => The status is 'CANCELLED'.
4. Search the response for B1. => B1 is absent.
5. Send GET /orders with buyer-b's token. => 200 with only B1.
