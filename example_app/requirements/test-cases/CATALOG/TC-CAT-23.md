---
id: TC-CAT-23
title: Details page shows out-of-stock status
reqs: ["REQ-PRD-01"]
priority: high
type: functional
layer: e2e
mode: playwright
effort: S
risk: medium
grade: The 'Out of stock' status on the details page is a deterministic UI assertion with no existing coverage.
---

## Preconditions
Seed catalog is loaded.

## Steps
1. Open http://localhost/products/p-1009. => The status reads 'Out of stock'.
2. Open http://localhost/products/p-1030. => The status reads 'Out of stock'.
3. Send GET {API}/products/p-1009. => 200 with inStock=false.
