---
id: TC-CAT-09
title: Products API search returns matching seed products
reqs: ["REQ-CAT-03"]
priority: high
type: functional
layer: api
mode: api
effort: S
risk: medium
grade: Search over the seed catalog through query parameters needs an HTTP-level test, which the mocked-data service tests do not replace.
---

## Preconditions
Seed catalog is loaded.

## Steps
1. Send GET {API}/products?search=wIrElEsS%20mOuSe&size=100. => 200 and the result includes p-1001.
2. Send GET {API}/products?search=ireless%20Mou&size=100. => 200 and the result includes p-1001.
3. Send GET {API}/products?search=gAmInG&size=100. => The result includes all 4 Gaming products, and every item contains 'gaming' in name, description or category.
4. Send GET {API}/products?search=zzqx7731. => 200 with an empty list.
