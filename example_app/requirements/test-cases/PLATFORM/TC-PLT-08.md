---
id: TC-PLT-08
title: Auth errors use the code and message shape
reqs: ["REQ-PLT-05"]
priority: high
type: negative
layer: api
mode: api
effort: M
risk: high
grade: The auth service's code and message error contract is a known gap observable only in HTTP responses (no impact data).
---

## Preconditions
Auth service running.

## Steps
1. POST /api/v1/auth/register with body {}. => 4xx JSON with 'code' and 'message'; the message begins 'Validation failed for: ' and names the fields.
2. POST /api/v1/auth/login with body {"email":. => 4xx JSON with 'code' and 'message' and no framework default fields.
3. POST /api/v1/auth/login for nobody-<ts>@example.test with password Passw0rd!23. => 4xx JSON with 'code' and 'message'.
4. GET /api/v1/auth/no-such-route. => 404 JSON with 'code' and 'message'.

## Notes
Known gap DRIFT-020: expected to fail until closed.
