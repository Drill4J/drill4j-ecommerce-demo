---
id: TC-ACC-21
title: Password change requires a valid token
reqs: ["REQ-ACC-03"]
priority: critical
type: security
layer: api
mode: api
effort: S
risk: high
grade: Password change without a valid token must return 401 and leave the old password working (REQ-ACC-03 known gap; no impact data).
---

## Preconditions
User acc03.auth.{ts}@example.com exists with password Passw0rd!2026.

## Steps
1. Change password with current 'Passw0rd!2026' and new 'N3wPassw0rd!2026' with no Authorization header => 401
2. Send the same request with 'Bearer invalid.token.value' => 401
3. Sign in with 'N3wPassw0rd!2026' => Sign-in is rejected
4. Sign in with 'Passw0rd!2026' => Sign-in succeeds

## Notes
Known gap (DRIFT-028). May fail until closed.
