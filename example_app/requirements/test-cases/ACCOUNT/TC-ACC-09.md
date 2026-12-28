---
id: TC-ACC-09
title: Address field validation separates blank from minimal non-blank values
reqs: ["REQ-ACC-02"]
priority: medium
type: boundary
layer: api
mode: api
effort: S
risk: medium
grade: Blank versus single-character validation of the five address fields is observable at the HTTP boundary with one parameterized test, and no listed test clearly checks it (no impact data).
---

## Preconditions
The address input validator can be called in isolation.

## Steps
1. Validate an address with all five fields set to 'A' => Validation passes
2. For each of the five fields in turn, set it to '' and keep the others 'A' => Validation fails in all five runs
3. For each of the five fields in turn, set it to a single space and keep the others 'A' => Validation fails in all five runs
