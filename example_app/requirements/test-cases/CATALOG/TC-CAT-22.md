---
id: TC-CAT-22
title: Details page shows all fields and returns to the list
reqs: ["REQ-PRD-01"]
priority: critical
type: functional
layer: e2e
mode: playwright
effort: M
risk: medium
grade: E2E-004 is left unlinked because opening details does not clearly verify the fields, image, stock status or return link.
---

## Preconditions
Seed catalog is loaded.

## Steps
1. Send GET {API}/products/p-1001 and record the response. => 200 with name 'Wireless Mouse' and price 24.99.
2. Open http://localhost and click 'Details' on 'Wireless Mouse'. => The page shows the recorded name, category, description and price.
3. Inspect the image and stock status. => The image loads and the status reads 'In stock'.
4. Click 'Back to products'. => The product list is shown.
