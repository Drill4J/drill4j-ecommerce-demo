---
id: TC-ACC-14
title: Editing an address and changing the default after creation are not supported
reqs: ["REQ-ACC-02"]
priority: low
type: negative
layer: api
mode: api
effort: S
risk: low
grade: Rejection of PUT and PATCH with unchanged address data is a direct HTTP contract check (no impact data).
---

## Preconditions
User acc02.noedit.{ts}@example.com has default address A ('1 A St') and non-default address B ('2 B St').

## Steps
1. Send PUT to B's address resource with street '9 New St' and the other fields unchanged => The request is rejected (404 or 405)
2. Send PATCH to B's address resource with isDefault=true => The request is rejected (404 or 405)
3. List addresses => B's street is still '2 B St', A is still default and B is not
