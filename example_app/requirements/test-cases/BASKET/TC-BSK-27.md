---
id: TC-BSK-27
title: GET /basket returns the basket payload with items and totals
reqs: ["REQ-BSK-02"]
priority: high
type: functional
layer: api
mode: api
effort: S
risk: medium
automation: ["java:BasketControllerWebMvcTest#getBasketShouldReturnBasketPayload"]
grade: Existing test covers it; no impact data.
---

## Preconditions
Authenticated user with at least one item in the basket.

## Steps
1. GET /basket as that user => 200 with the items (product, quantity, line total) and the basket total

## Notes
Derived from an existing test that no designed case covered (Grader orphan pass, resolved by adding the case instead of ignoring the test).
