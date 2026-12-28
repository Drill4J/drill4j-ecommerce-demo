---
id: TC-CAT-06
title: GET /products applies defaults, id ordering and total count
reqs: ["REQ-CAT-02"]
priority: critical
type: functional
layer: api
mode: api
effort: M
risk: medium
automation: ["java:ProductServiceTest#listProductsShouldReturnSortedFirstPage"]
grade: The X-Total-Count and CORS exposure headers are observable only over HTTP (REQ-CAT-02 known gap), and the service first-page test does not cover them.
---

## Preconditions
Seed catalog is loaded.

## Steps
1. Send GET {API}/products with no parameters. => 200 with 8 products, the first being p-1001, and header X-Total-Count: 39.
2. Send GET {API}/products?page=0&size=8. => The ids and their order are identical to the response without parameters.
3. Request page=0 through page=4 with size=8 and concatenate the ids. => Page sizes are 8, 8, 8, 8, 7; there are 39 unique ids in ascending order.
4. Send GET {API}/products?page=0&size=8 with header Origin: http://localhost. => X-Total-Count is 39 and, if the API is cross-origin to the SPA, Access-Control-Expose-Headers includes X-Total-Count.

## Notes
Known-gap requirement (DRIFT-010): tests the target behaviour and is expected to fail until the gap is closed.
