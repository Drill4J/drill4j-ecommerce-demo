---
id: TC-ACC-20
title: Password policy boundaries
reqs: ["REQ-ACC-03"]
priority: medium
type: boundary
layer: api
mode: api
effort: S
risk: high
grade: Password length and composition boundaries are auth rules best checked through the API against the target behaviour despite the known gap in REQ-ACC-03, and E2E C11 is not linked because its title indicates only a valid sign-up, not these rejection boundaries (no impact data).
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
