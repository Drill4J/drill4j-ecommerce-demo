---
id: TC-ACC-12
title: Addresses are isolated between users
reqs: ["REQ-ACC-02"]
priority: critical
type: security
layer: api
mode: api
effort: M
risk: high
grade: Cross-user data isolation must be verified with two real tokens at the HTTP boundary (no impact data).
---

## Preconditions
Users acc02.a.{ts}@example.com and acc02.b.{ts}@example.com have valid tokens. A has one address at '1 A St'; B has one address at '2 B St'.

## Steps
1. List addresses with A's token => 200; only A's address is returned
2. Delete B's address id with A's token => 404
3. List addresses with B's token => 200; B's address still exists and is default
4. Delete id '999999999' with A's token => 404
