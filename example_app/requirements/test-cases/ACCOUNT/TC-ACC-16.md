---
id: TC-ACC-16
title: Successful password change signs out and replaces the old password
reqs: ["REQ-ACC-03"]
priority: critical
type: functional
layer: e2e
mode: playwright
effort: M
risk: high
automation: ["e2e:auth.spec.ts#C10 Change password sign out and sign in with new password"]
grade: Forced sign-out, redirect and success message are UI behaviour in an authentication flow (REQ-ACC-03 known gap; no impact data).
---

## Preconditions
New user acc03.ok.{ts}@example.com, password Passw0rd!2026, is signed in.

## Steps
1. On /account submit current 'Passw0rd!2026' and new 'N3wPassw0rd!2026' => The browser goes to /signin and shows a success message
2. Open /account by URL => The browser is sent to /signin, confirming the user is signed out
3. Sign in with 'Passw0rd!2026' => Sign-in fails and the user stays on /signin
4. Sign in with 'N3wPassw0rd!2026' => Sign-in succeeds

## Notes
Known gap (DRIFT-028). Expected to fail until closed.
