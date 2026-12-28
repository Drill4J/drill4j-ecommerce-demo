---
id: TC-ACC-11
title: Deleting a non-default or the last address keeps default state consistent
reqs: ["REQ-ACC-02"]
priority: medium
type: boundary
layer: api
mode: api
effort: M
risk: medium
grade: Default state after deleting non-default and last addresses is observable through the address API after multi-step setup (no impact data).
---

## Preconditions
New user acc02.last.{ts}@example.com has default address A ('1 A St') and non-default address B ('2 B St').

## Steps
1. Delete B => 204
2. List addresses => Only A remains, with isDefault=true
3. Delete A => 204
4. List addresses => 200; the list is empty
5. Create address C with street '3 C St' and isDefault=false, other fields non-blank => 201; C has isDefault=true
