---
id: TC-CAT-15
title: API category filter is exact and case-insensitive
reqs: ["REQ-CAT-04"]
priority: high
type: boundary
layer: api
mode: api
effort: S
risk: medium
automation: ["java:ProductControllerWebMvcTest#listProductsShouldReturnFilteredBodyForKnownCategory","java:ProductServiceTest#listProductsShouldFilterByKnownCategoryWithPagination"]
grade: The known-category WebMvc test does not show case-insensitivity or rejection of partial and unknown values (REQ-CAT-04 known gap), so it is left unlinked.
---

## Preconditions
Seed catalog is loaded.

## Steps
1. Send GET {API}/products?category=Gaming&size=100. => 200 with 4 products, all in Gaming.
2. Send GET {API}/products?category=gAMING&size=100. => 200 with the same 4 ids.
3. Send GET {API}/products?category=Gam. => 200 with an empty list.
4. Send GET {API}/products?category=Toys. => 200 with an empty list.

## Notes
Known-gap requirement (DRIFT-011): tests the target behaviour and is expected to fail until the gap is closed.
