---
id: TC-AUT-05
title: Sign-up rejects blank and missing password
reqs: ["REQ-AUT-02"]
priority: high
type: negative
layer: api
mode: api
effort: S
risk: high
grade: Blank and missing password errors, and the absence of a created account, are checked through the auth endpoints (no impact data).
---

## Preconditions
Auth is running. The email aut02pw.<ts>@example.com is unused.

## Steps
1. POST /auth/signup with only email aut02pw.<ts>@example.com => 400 'Password is required'
2. POST with that email and password '' => 400 'Password is required'
3. POST with that email and password '        ' (8 spaces) => 400 'Password is required'
4. POST /auth/signin with that email and password P@ssw0rd_123! => 400, so no account was created
