---
id: TC-AUT-04
title: Sign-up rejects blank, missing and malformed email
reqs: ["REQ-AUT-02"]
priority: high
type: negative
layer: api
mode: api
effort: S
risk: high
grade: Email validation codes and messages are observable at the sign-up HTTP boundary (no impact data).
---

## Preconditions
Auth is running.

## Steps
1. POST /auth/signup with only password P@ssw0rd_123! (no email field) => 400 VALIDATION_ERROR 'Email is required'
2. POST with email '' and password P@ssw0rd_123! => 400 VALIDATION_ERROR 'Email is required'
3. POST with email '   ' and password P@ssw0rd_123! => 400 VALIDATION_ERROR 'Email is required'
4. POST with email 'aut02.example.com' and password P@ssw0rd_123! => 400 'Email must be valid'
5. POST with email 'aut02@' and password P@ssw0rd_123! => 400 'Email must be valid'
