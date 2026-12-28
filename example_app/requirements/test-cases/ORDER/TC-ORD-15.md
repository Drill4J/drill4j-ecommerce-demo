---
id: TC-ORD-15
title: Cancelling an order older than 24 hours returns 400
reqs: ["REQ-ORD-03"]
priority: high
type: negative
layer: api
mode: api
effort: M
risk: medium
grade: The expired-window 400 and unchanged status are HTTP behaviour that needs an aged order, with REQ-ORD-03 a known gap (no impact data).
---

## Preconditions
buyer-a has PLACED_COD order A1 backdated by 25 hours.

## Steps
1. Send POST /orders/A1/cancel with buyer-a's token. => 400 with a message containing 'Cancellation window has expired'.
2. Send GET /orders/A1. => Status is still 'PLACED_COD'.
3. Send GET /orders. => A1 is listed once with status 'PLACED_COD'.

## Notes
Known-gap requirement (DRIFT-003, DRIFT-014). It may fail until the gaps are closed.
