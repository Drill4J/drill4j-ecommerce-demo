---
id: TC-CAT-29
title: Product read APIs are public and return the documented fields
reqs: ["REQ-PRD-03"]
priority: critical
type: security
layer: api
mode: api
effort: S
risk: high
automation: ["java:ProductServiceTest#getProductByIdShouldReturnProductWhenProductExists"]
grade: Unauthenticated access and the exact seven-field response with its types are an HTTP contract that no existing test clearly verifies.
---

## Preconditions
Seed catalog is loaded; requests carry no Authorization header and no cookies.

## Steps
1. Send GET {API}/products. => 200 with a list of 8 products.
2. Inspect each list item. => Each has exactly id, name, description, price, imageUrl, category and inStock.
3. Send GET {API}/products/p-1001. => 200 with exactly the same seven fields, name 'Wireless Mouse' and price 24.99.
4. Check the field types in the response. => id, name, description, imageUrl and category are strings, price is a number and inStock is a boolean.

## Notes
Related drift: DRIFT-017.
