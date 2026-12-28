---
id: TC-CAT-07
title: GET /products clamps negative page and small size
reqs: ["REQ-CAT-02"]
priority: high
type: boundary
layer: api
mode: api
effort: S
risk: medium
automation: ["java:ProductServiceTest#listProductsShouldFallbackToFirstPageWhenPageIsNegative","java:ProductServiceTest#listProductsShouldFallbackToDefaultPageSizeWhenRequestedSizeIsLessThanTen"]
grade: Parameter clamping is checked at the HTTP boundary (REQ-CAT-02 known gap), and the existing service test for sizes below ten appears to expect different behaviour from the target minimum of 5.
---

## Preconditions
Seed catalog is loaded.

## Steps
1. Send GET {API}/products?page=-1. => 200 with the same 8 ids as page=0.
2. Send GET {API}/products?size=1. => 200 with 5 products.
3. Send GET {API}/products?size=4. => 200 with 5 products.
4. Send GET {API}/products?size=5 and then ?size=6. => The responses contain 5 and 6 products respectively.
5. Send GET {API}/products?page=2&size=13. => 200 with 13 products, the last page being exactly full, and X-Total-Count: 39.

## Notes
Known-gap requirement (DRIFT-010): tests the target behaviour and is expected to fail until the gap is closed.
