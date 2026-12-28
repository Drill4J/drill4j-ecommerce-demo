---
id: TC-ORD-20
title: Reorder skips out-of-stock lines and reports their ids
reqs: ["REQ-ORD-04"]
priority: high
type: functional
layer: api
mode: api
effort: M
risk: medium
grade: The skippedProductIds field and resulting basket are payload assertions that need out-of-stock setup, with REQ-ORD-04 a known gap (no impact data).
---

## Preconditions
buyer-a has order A1 with 1 x P1 and 1 x P2 and an empty basket. P2 stock is then set to 0 and P1 stays in stock.

## Steps
1. Send POST /orders/A1/reorder with buyer-a's token. => A success response.
2. Read skippedProductIds. => It equals [2].
3. Read buyer-a's basket. => It holds 1 x P1 and no P2.

## Notes
Known-gap requirement (DRIFT-002, DRIFT-024). It may fail until the gaps are closed.
