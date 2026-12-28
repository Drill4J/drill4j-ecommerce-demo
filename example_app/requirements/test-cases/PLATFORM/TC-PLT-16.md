---
id: TC-PLT-16
title: Product list p95 is below 500 ms
reqs: ["REQ-PLT-09"]
priority: medium
type: boundary
layer: api
mode: api
effort: S
risk: low
grade: The known-gap p95 target is a short sequence of timed product list requests (no impact data).
---

## Preconditions
Local backend freshly started with the 39-product seed and no other load.

## Steps
1. GET /api/v1/products and check the total item count. => 200 with a total of 39 products.
2. Send 5 warm-up GET requests to the same URL. => All return 200.
3. Send 20 sequential GET requests and record each duration. => All 20 return 200.
4. Calculate p95 as the 19th value of the sorted durations. => p95 is below 500 ms.

## Notes
DRIFT-027 is linked to this requirement.
