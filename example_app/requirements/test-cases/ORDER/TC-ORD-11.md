---
id: TC-ORD-11
title: Order query logic filters by owner and sorts oldest first
reqs: ["REQ-ORD-02"]
priority: high
type: functional
layer: api
mode: api
effort: M
risk: high
grade: Owner filtering, oldest-first ordering and the 404 for another user's order are data-isolation behaviour observable over HTTP, and no api-layer test name clearly covers them (the generic get-order and 404-mapping tests do not check ownership); no impact data.
---

## Preconditions
A repository fixture holds user 101's orders 11 (2026-12-20T10:00Z, CANCELLED) and 12 (2026-12-21T10:00Z), and user 202's order 13. They are inserted as 12, 13, 11.

## Steps
1. Request the order list for user 101. => The result is [11, 12].
2. Request order 11 for user 101. => Order 11 is returned.
3. Request order 13 for user 101. => A not-found result that maps to 404.
