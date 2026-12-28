---
id: TC-PLT-17
title: Basket UI reflects an update within 300 ms of the API response
reqs: ["REQ-PLT-09"]
priority: medium
type: boundary
layer: e2e
mode: playwright
effort: M
risk: low
grade: Response-to-render latency is observable only in the browser; E2E-008 checks basket updates but not timing, which is a known gap (no impact data).
---

## Preconditions
User plt09-<ts>@example.test is signed in at http://localhost with 1 unit of product 1 in the basket. Browser timing capture is enabled.

## Steps
1. Open the basket page. => Product 1 is shown with quantity 1.
2. Increase the quantity by 1 and record when the API response arrives and when the UI shows the server's quantity and total. => The UI shows the server result.
3. Repeat until 20 measurements are collected, alternating between increase and decrease. => Each update displays the server's quantity and total.
4. Calculate p95 of the response-to-render intervals. => p95 is at most 300 ms.

## Notes
Known gap DRIFT-027: may fail until closed.
