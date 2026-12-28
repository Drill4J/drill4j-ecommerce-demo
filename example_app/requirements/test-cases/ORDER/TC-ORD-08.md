---
id: TC-ORD-08
title: GET /orders returns the full list without pagination
reqs: ["REQ-ORD-02"]
priority: medium
type: boundary
layer: api
mode: api
effort: M
risk: low
grade: The absence of pagination is an HTTP contract that can be checked by placing 25 orders through the API (no impact data).
---

## Preconditions
A new user, buyer-a, has no orders.

## Steps
1. Send GET /orders with buyer-a's token. => 200 with an empty list.
2. Place 25 orders of 1 x P1 sequentially and record their ids. => All 25 placements succeed.
3. Send GET /orders. => 200 with all 25 ids, oldest first.
4. Inspect the body and headers. => There is no next-page link, cursor or page metadata that hides further results.

## Notes
P1 stock must be at least 25.
