---
id: TC-ORD-16
title: Cancelling a foreign or unknown order returns 404
reqs: ["REQ-ORD-03"]
priority: critical
type: security
layer: api
mode: api
effort: S
risk: high
grade: Cross-user cancel isolation is a 404 and unchanged-state check at the API, under the REQ-ORD-03 known gap (no impact data).
---

## Preconditions
buyer-a has a newly placed order A1. buyer-b exists.

## Steps
1. Send POST /orders/A1/cancel with buyer-b's token. => 404.
2. Send GET /orders/A1 with buyer-a's token. => Status is still 'PLACED_COD'.
3. Send POST /orders/99999999/cancel with buyer-b's token. => 404.

## Notes
Known-gap requirement (DRIFT-003, DRIFT-014). It may fail until the gaps are closed.
