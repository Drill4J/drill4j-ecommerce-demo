---
id: TC-AUT-10
title: Wrong password and unknown email give an identical error
reqs: ["REQ-AUT-03"]
priority: critical
type: security
layer: api
mode: api
effort: S
risk: high
grade: Identical responses for a wrong password and an unknown email must be compared at the HTTP level to rule out account enumeration (no impact data).
---

## Preconditions
User aut03n.<ts>@example.com with password P@ssw0rd_123! exists. nobody.<ts>@example.com does not exist.

## Steps
1. POST /auth/signin with aut03n.<ts>@example.com and 'Wr0ng_Pass!' => 400 'Invalid email or password' and no token
2. POST /auth/signin with nobody.<ts>@example.com and P@ssw0rd_123! => 400 'Invalid email or password' and no token
3. Compare both responses, ignoring timestamps => Status, code, message and body structure are identical
4. POST /auth/signin with aut03n.<ts>@example.com and 'p@ssw0rd_123!' => 400 'Invalid email or password', so the password is case-sensitive
