---
id: TC-ACC-18
title: Password change rejects a wrong current or unchanged new password
reqs: ["REQ-ACC-03"]
priority: critical
type: negative
layer: api
mode: api
effort: S
risk: high
grade: The 400 messages and unchanged credentials for wrong or reused passwords are observable at the auth API (REQ-ACC-03 known gap; no impact data).
---

## Preconditions
New user acc03.neg.{ts}@example.com with password Passw0rd!2026 and a valid token.

## Steps
1. Change password with current 'Wrong0ne!2026' and new 'N3wPassw0rd!2026' => 400 with message 'Current password is incorrect'
2. Change password with current 'Passw0rd!2026' and new 'Passw0rd!2026' => 400 with a message starting 'New password must be different'
3. Sign in with 'N3wPassw0rd!2026' => Sign-in is rejected
4. Sign in with 'Passw0rd!2026' => Sign-in succeeds

## Notes
Known gap (DRIFT-028). May fail until closed.
