---
id: TC-CAT-12
title: Category buttons are derived from served product data
reqs: ["REQ-CAT-04"]
priority: high
type: functional
layer: e2e
mode: playwright
effort: M
risk: medium
grade: Deriving category buttons from served data is a UI behaviour under the REQ-CAT-04 known gap, verified by stubbing the product response.
---

## Preconditions
The browser test can stub GET /products.

## Steps
1. Open http://localhost with the seed catalog. => Buttons exist for Accessories, Audio, Fitness, Gaming, Home, Office, Photography and Storage, including categories absent from page 1.
2. Stub GET /products with products in categories 'Audio' and 'QA Zeta' only, then reload. => Category buttons 'Audio' and 'QA Zeta' are shown.
3. Inspect the list of category buttons. => No button for Gaming or any other category absent from the stub is shown.

## Notes
Known-gap requirement (DRIFT-011): tests the target behaviour and is expected to fail until the gap is closed.
