---
id: TC-ACC-19
title: Password change rejects a weak new password
reqs: ["REQ-ACC-03"]
priority: high
type: negative
layer: api
mode: api
effort: S
risk: high
grade: A weak or empty new password must produce a 400 and leave the credentials unchanged, which is checked at the auth API (REQ-ACC-03 known gap; no impact data).
---

## Preconditions
New user acc03.weak.{ts}@example.com with password Passw0rd!2026 and a valid token.

## Steps
1. Change password with current 'Passw0rd!2026' and new '123' => 400 with a password policy error
2. Change password with current 'Passw0rd!2026' and an empty new password => 400
3. Sign in with '123' => Sign-in is rejected
4. Sign in with 'Passw0rd!2026' => Sign-in succeeds

## Notes
Known gap (DRIFT-028). May fail until closed.
