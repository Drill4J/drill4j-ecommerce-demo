---
id: TC-ACC-08
title: Address creation rejects each blank field
reqs: ["REQ-ACC-02"]
priority: high
type: negative
layer: api
mode: api
effort: S
risk: medium
grade: Rejection of blank, omitted and null fields depends on request binding and error mapping at the HTTP boundary (no impact data).
---

## Preconditions
New user acc02.blank.{ts}@example.com with a valid token and no addresses. Base payload: fullName 'Ann Test', street '1 Main St', city 'Springfield', postalCode '12345', country 'US'.

## Steps
1. Create with the base payload but fullName '' => 4xx validation error; no id is returned
2. Create with the base payload but street '   ' => 4xx validation error; no id is returned
3. Create with the base payload but city omitted => 4xx validation error; no id is returned
4. Create with the base payload but postalCode null => 4xx validation error; no id is returned
5. Create with the base payload but country '\t' => 4xx validation error; no id is returned
6. List addresses => 200; the list is empty
