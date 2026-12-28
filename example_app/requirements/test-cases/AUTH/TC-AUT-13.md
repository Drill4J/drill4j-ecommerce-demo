---
id: TC-AUT-13
title: Verify accepts a valid Bearer token
reqs: ["REQ-AUT-05"]
priority: critical
type: functional
layer: api
mode: api
effort: S
risk: high
grade: Bearer verification is a simple HTTP contract that no existing test name covers (no impact data).
---

## Preconditions
Auth is running.

## Steps
1. POST /auth/signup with ver.<ts>@example.com and P@ssw0rd_123! => 201 with userId and token
2. POST /auth/verify with 'Authorization: Bearer <token>' => 200
3. Inspect the body => userId matches sign-up and email is ver.<ts>@example.com
