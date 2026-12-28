---
id: TC-ACC-10
title: Default address is assigned, replaced and promoted correctly
reqs: ["REQ-ACC-02"]
priority: critical
type: functional
layer: api
mode: api
effort: M
risk: high
grade: Default assignment, replacement and promotion are persisted state transitions across several address requests (per-user data; no impact data).
---

## Preconditions
New user acc02.default.{ts}@example.com with a valid token and no addresses. All addresses use fullName 'Ann Test', city 'Springfield', postalCode '12345', country 'US'.

## Steps
1. Create address A with street '1 A St' and isDefault=false => 201; A has isDefault=true because it is the first address
2. Create address B with street '2 B St' and no isDefault => 201; B has isDefault=false
3. Create address C with street '3 C St' and isDefault=true => 201; C has isDefault=true
4. List addresses => Three addresses; only C is default
5. Delete C => 204
6. List addresses => A and B remain and exactly one of them is default
