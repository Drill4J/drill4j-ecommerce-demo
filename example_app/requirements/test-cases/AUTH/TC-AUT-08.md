---
id: TC-AUT-08
title: Sign-up normalizes email and rejects case-insensitive duplicates
reqs: ["REQ-AUT-02"]
priority: high
type: negative
layer: api
mode: api
effort: S
risk: high
grade: Email normalisation and the 409 for case variants belong at the HTTP boundary, and the web duplicate test does not indicate either trimming or case handling (no impact data).
---

## Preconditions
Auth is running. The email dup.<ts>@example.com is unused.

## Steps
1. POST /auth/signup with email '  Dup.<ts>@Example.COM  ' and password P@ssw0rd_123! => 201 and email is 'dup.<ts>@example.com'
2. POST /auth/signup with 'dup.<ts>@example.com' and P@ssw0rd_123! => 409 CONFLICT
3. POST /auth/signup with 'DUP.<ts>@EXAMPLE.COM' and 'An0ther_Pass!' => 409 CONFLICT
4. POST /auth/signin with 'dup.<ts>@example.com' and P@ssw0rd_123! => 200, so the original account is unchanged
