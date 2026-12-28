---
id: TC-HOME-03
title: Featured endpoint returns only featured products sorted by id ascending
reqs: ["REQ-HOME-02"]
priority: critical
type: functional
layer: api
mode: api
effort: M
risk: medium
automation: ["java:ProductControllerWebMvcTest#listFeaturedProductsShouldReturnNonEmptyPayload","java:ProductServiceTest#listFeaturedShouldReturnOnlyFeaturedProducts"]
grade: This is an HTTP contract, and the existing test names cover a non-empty payload and featured-only filtering but not ascending id order, the minimum of 4 or full catalog set equality, so these remain potential gaps (no impact data).
---

## Preconditions
Seed data loaded.

## Steps
1. Send GET {API}/products/featured without an authorization header. => HTTP 200 with a JSON array.
2. Count the array items. => There are 8 items, which satisfies the minimum of 4.
3. Compare the `id` of each item with the next one. => Every id is strictly greater than the previous one.
4. Send GET {API}/products and collect all products, following pagination if present. => HTTP 200 and the full catalog is collected.
5. Compare the set of featured-endpoint ids with the ids of catalog products where `featured` is true. => The sets are identical, and no product with `featured` false is in the featured response.
