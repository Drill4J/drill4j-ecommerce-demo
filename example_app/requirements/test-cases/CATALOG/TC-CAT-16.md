---
id: TC-CAT-16
title: Blank category is treated as no filter
reqs: ["REQ-CAT-04"]
priority: medium
type: boundary
layer: api
mode: api
effort: S
risk: medium
grade: Blank-category handling is a known gap (REQ-CAT-04) checked at the HTTP boundary, and the known-category test is not linked because it does not clearly verify blank values (no impact data).
---

## Preconditions
Fixture with 2 'Audio' and 3 'Home' products.

## Steps
1. Apply the category filter with an empty string. => All 5 products are returned.
2. Apply the category filter with three spaces. => All 5 products are returned.
3. Apply the category filter with 'AUDIO'. => Only the 2 Audio products are returned.

## Notes
Known-gap requirement (DRIFT-011): tests the target behaviour and is expected to fail until the gap is closed.
