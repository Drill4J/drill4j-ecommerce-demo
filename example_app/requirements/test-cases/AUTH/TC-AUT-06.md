---
id: TC-AUT-06
title: Password minimum length boundary of 7 and 8 characters
reqs: ["REQ-AUT-02"]
priority: high
type: boundary
layer: unit
mode: unit
effort: S
risk: high
grade: The 7/8 character boundary is pure validation logic, and no existing test name indicates that it is checked (no impact data).
---

## Preconditions
Registration validator is under test with an empty user store.

## Steps
1. Register len7.<ts>@example.com with password 'Aa1!aaa' (7 characters) => Validation error (400) with the minimum length message
2. Register len8.<ts>@example.com with password 'Aa1!aaaa' (8 characters) => Registration succeeds
3. Register len13.<ts>@example.com with password 'P@ssw0rd_123!' => Registration succeeds
