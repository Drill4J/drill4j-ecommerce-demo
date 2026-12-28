---
id: TC-ORD-21
title: Reorder with every line unavailable is rejected and the basket is unchanged
reqs: ["REQ-ORD-04"]
priority: high
type: negative
layer: api
mode: api
effort: M
risk: medium
grade: The all-unavailable 400 and unchanged basket are observable through the API, under the REQ-ORD-04 known gap (no impact data).
---

## Preconditions
buyer-a has order A1 with 1 x P1 and 1 x P2. The basket holds 1 x P3. P1 and P2 stock is then set to 0.

## Steps
1. Send POST /orders/A1/reorder with buyer-a's token. => 400 with the message 'No items available to reorder'.
2. Read buyer-a's basket. => It holds exactly 1 x P3.
3. Send GET /orders/A1. => A1 is unchanged.

## Notes
Known-gap requirement (DRIFT-002, DRIFT-024). It may fail until the gaps are closed.
