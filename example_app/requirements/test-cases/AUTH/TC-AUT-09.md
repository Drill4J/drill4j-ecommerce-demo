---
id: TC-AUT-09
title: Sign-in succeeds with correct credentials and any email case
reqs: ["REQ-AUT-03"]
priority: critical
type: functional
layer: api
mode: api
effort: S
risk: high
grade: Case-insensitive sign-in and token verification are payload-level behaviour with no clearly matching existing test (no impact data).
---

## Preconditions
User aut03.<ts>@example.com with password P@ssw0rd_123! exists.

## Steps
1. POST /auth/signin with aut03.<ts>@example.com and P@ssw0rd_123! => 200 with userId, email aut03.<ts>@example.com and a non-empty token
2. POST /auth/signin with AUT03.<ts>@EXAMPLE.COM and P@ssw0rd_123! => 200 with the same userId
3. POST /auth/verify with the token from the second sign-in => 200 with the same userId and email
