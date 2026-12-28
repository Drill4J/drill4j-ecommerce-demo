---
id: TC-ORD-23
title: Reorder rolls back all lines when one line fails
reqs: ["REQ-ORD-04"]
priority: critical
type: negative
layer: unit
mode: api
effort: L
risk: high
grade: Transaction rollback needs an integration test with real persistence and injected failure rather than the hinted mocked unit test, and REQ-ORD-04 is a known gap (no impact data).
---

## Preconditions
A past order has lines P1 x 2 and P2 x 1. The basket holds P3 x 1. Transaction support is real or an in-memory equivalent, and the basket writer is set to throw on the P2 line.

## Steps
1. Run reorder for the order. => The operation returns an error.
2. Read the basket. => It holds only P3 x 1, so the P1 line was rolled back.
3. Remove the injected failure and run reorder again. => The basket holds P1 x 2, P2 x 1 and P3 x 1.

## Notes
Known-gap requirement (DRIFT-002, DRIFT-024). It is expected to fail until the gaps are closed.
