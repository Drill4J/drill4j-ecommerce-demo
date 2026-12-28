---
id: TC-AUT-14
title: Verify rejects missing, non-Bearer, tampered and expired credentials
reqs: ["REQ-AUT-05"]
priority: critical
type: security
layer: api
mode: api
effort: M
risk: high
grade: The 401 mappings are HTTP behaviour, and the expiry step requires the auth service to run with a lifetime under 5 seconds (no impact data).
---

## Preconditions
Auth runs with AUTH_JWT_TTL_SECONDS=2. User verneg.<ts>@example.com exists with password P@ssw0rd_123!.

## Steps
1. POST /auth/verify without an Authorization header => 401 'Missing Authorization header'
2. POST /auth/verify with 'Authorization: Basic dXNlcjpwYXNz' => 401 'Authorization header must be a Bearer token'
3. Sign in, change the first character of the token signature and verify it at once => 401 'Invalid or expired token'
4. POST /auth/verify with 'Authorization: Bearer abc.def.ghi' => 401 'Invalid or expired token'
5. Sign in, wait 5 seconds and verify the unmodified token => 401 'Invalid or expired token'
