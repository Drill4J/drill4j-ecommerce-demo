---
id: TC-CAT-21
title: Seed catalog satisfies the documented data invariants
reqs: ["REQ-CAT-06"]
priority: high
type: functional
layer: api
mode: api
effort: M
risk: medium
grade: The seed counts, ids and price need one integration test over the full catalog, and the non-empty featured-list test does not verify these invariants (no impact data).
---

## Preconditions
Backend test suite loads the shipped products.json.

## Steps
1. Count products and distinct categories. => 39 products; categories are exactly Accessories, Audio, Fitness, Gaming, Home, Office, Photography and Storage.
2. Count featured products. => Exactly 8.
3. List out-of-stock product ids. => Exactly p-1009 and p-1030.
4. Sort by id and read the first product. => p-1001, 'Wireless Mouse', price 24.99.
5. Count products in Gaming. => Exactly 4.
6. Run the backend test suite. => One test asserting all of these invariants is present and passes.

## Notes
Related drift: DRIFT-031.
