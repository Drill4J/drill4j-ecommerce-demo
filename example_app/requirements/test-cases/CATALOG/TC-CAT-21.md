---
id: TC-CAT-21
title: Seed catalog satisfies the documented data invariants
reqs: ["REQ-CAT-06"]
priority: high
type: functional
layer: unit
mode: unit
effort: S
risk: medium
grade: Seed invariants can be asserted directly on the data, and no existing test name indicates that the counts and specific products are checked.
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
