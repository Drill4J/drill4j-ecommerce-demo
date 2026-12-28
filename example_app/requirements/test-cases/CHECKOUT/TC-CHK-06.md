---
id: TC-CHK-06
title: Non-blank shipping values are accepted without format or length checks
reqs: ["REQ-CHK-02"]
priority: medium
type: boundary
layer: api
mode: api
effort: S
risk: low
grade: Acceptance of any non-blank value (REQ-CHK-02 known gap) is checked most directly with a few requests (no impact data).
---

## Preconditions
Authenticated user with 1 x T-40.00.

## Steps
1. POST /checkout/preview with fullName 'X', phone 'abc', addressLine '1', city 'Q', postalCode '!'. => 200 with those values in the shipping info.
2. POST /checkout/preview with fullName of 200 'A' characters and the default values otherwise. => 200 and fullName is returned complete.
3. POST /orders with the values from the first step. => 201 with status PLACED_COD.

## Notes
Known-gap requirement.
