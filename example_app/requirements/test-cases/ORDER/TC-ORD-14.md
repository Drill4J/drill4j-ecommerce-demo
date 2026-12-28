---
id: TC-ORD-14
title: Cancellation window is enforced around 24 hours
reqs: ["REQ-ORD-03"]
priority: critical
type: boundary
layer: api
mode: api
effort: M
risk: high
grade: The 24-hour boundary on REQ-ORD-03 (known-gap) is best checked by an integration test with a controlled clock or order timestamps, and the existing cancel test does not indicate any window enforcement; no impact data.
---

## Preconditions
The clock is fixed at 2026-12-28T12:00:00Z. All test orders are PLACED_COD.

## Steps
1. Cancel an order placed at 2026-12-27T12:01:00Z (23 h 59 m old). => The order becomes CANCELLED.
2. Cancel an order placed at 2026-12-27T11:59:00Z (24 h 01 m old). => A 400-mapped error 'Cancellation window has expired'.
3. Read the second order's status. => It is still PLACED_COD.

## Notes
The exact 24 h point is unspecified and not asserted. Known-gap requirement (DRIFT-003, DRIFT-014).
