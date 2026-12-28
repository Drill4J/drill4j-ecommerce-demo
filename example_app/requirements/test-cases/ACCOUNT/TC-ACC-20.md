---
id: TC-ACC-20
title: Password policy boundaries
reqs: ["REQ-ACC-03"]
priority: medium
type: boundary
layer: unit
mode: unit
effort: S
risk: high
grade: Length, digit and letter boundaries are pure authentication validation logic suited to a parameterised unit test (REQ-ACC-03 known gap; no impact data).
---

## Preconditions
The password policy validator can be called in isolation.

## Steps
1. Validate 'Abcde12' (7 characters) => Rejected
2. Validate 'Abcde123' (8 characters) => Accepted
3. Validate 'abcdefgh' (no digit) => Rejected
4. Validate '12345678' (no letter) => Rejected

## Notes
Uses the assumed policy; align with the real one before running. Known gap (DRIFT-028).
