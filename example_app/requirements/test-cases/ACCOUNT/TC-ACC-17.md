---
id: TC-ACC-17
title: Password change API returns ok for a valid request
reqs: ["REQ-ACC-03"]
priority: high
type: integration
layer: api
mode: api
effort: S
risk: high
automation: ["java:AuthChangePasswordIntegrationTest#changePasswordShouldReturn200AndAllowSignInWithNewPassword","java:AuthServiceTest#changePasswordShouldSucceedWithValidCurrentPassword"]
grade: The response body and old-versus-new password sign-in are auth API behaviour already largely named by the integration test (REQ-ACC-03 known gap; no impact data).
---

## Preconditions
New user acc03.api.{ts}@example.com with password Passw0rd!2026 and a valid token.

## Steps
1. Change password with current 'Passw0rd!2026' and new 'N3wPassw0rd!2026' => 200 with body {"status":"ok"}
2. Sign in through the auth service with 'Passw0rd!2026' => Sign-in is rejected and no token is issued
3. Sign in through the auth service with 'N3wPassw0rd!2026' => Sign-in succeeds and a token is issued

## Notes
Known gap (DRIFT-028). May fail until closed.
