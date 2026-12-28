---
id: TC-CAT-30
title: A page beyond the last page returns an empty list
reqs: ["REQ-CAT-02"]
priority: medium
type: boundary
layer: api
mode: api
effort: S
risk: low
grade: An out-of-range page returning an empty list rather than an error is a single HTTP check of a known gap (REQ-CAT-02) with no existing coverage (no impact data).
---

## Preconditions
Catalog with fewer products than one page times the requested page number.

## Steps
1. List products with a page number past the last page => An empty list is returned, not an error

## Notes
Derived from an existing test that no designed case covered (Grader orphan pass, resolved by adding the case instead of ignoring the test).
