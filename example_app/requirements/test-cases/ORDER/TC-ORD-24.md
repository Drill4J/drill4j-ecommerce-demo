---
id: TC-ORD-24
title: Reordering a foreign or unknown order returns 404
reqs: ["REQ-ORD-04"]
priority: critical
type: security
layer: api
mode: api
effort: S
risk: high
grade: Foreign and unknown reorder isolation is a 404 and unchanged-basket check at the API, under the REQ-ORD-04 known gap (no impact data).
---

## Preconditions
buyer-a has order A1. buyer-b's basket holds 1 x P3.

## Steps
1. Send POST /orders/A1/reorder with buyer-b's token. => 404.
2. Send POST /orders/99999999/reorder with buyer-b's token. => 404.
3. Read buyer-b's basket. => It holds exactly 1 x P3.

## Notes
Known-gap requirement (DRIFT-002, DRIFT-024). It may fail until the gaps are closed.
