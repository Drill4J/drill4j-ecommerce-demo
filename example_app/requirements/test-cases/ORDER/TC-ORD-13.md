---
id: TC-ORD-13
title: A second cancel of the same order returns 400
reqs: ["REQ-ORD-03"]
priority: high
type: negative
layer: api
mode: api
effort: S
risk: medium
grade: The repeat-cancel 400 is an HTTP error mapping that the successful-cancel tests do not cover, and REQ-ORD-03 is a known gap (no impact data).
---

## Preconditions
buyer-a has a newly placed order A1.

## Steps
1. Send POST /orders/A1/cancel with buyer-a's token. => A success response.
2. Send POST /orders/A1/cancel again. => 400 with a message containing 'cannot be cancelled'.
3. Send GET /orders/A1. => 200 with status 'CANCELLED'.

## Notes
Known-gap requirement (DRIFT-003, DRIFT-014). It may fail until the gaps are closed.
