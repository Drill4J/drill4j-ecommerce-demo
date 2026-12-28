---
id: TC-MOB-08
title: Change password on a device
reqs: ["REQ-MOB-02"]
priority: critical
type: security
layer: mobile
mode: deferred
effort: M
risk: high
grade: This authentication change must be driven from the planned mobile app, so the web and API password tests do not cover it (no impact data).
---

## Preconditions
Run on iOS and on Android with a separate user per platform. User mob.pwd.<timestamp>@example.com with password Mob!Pass2027 is logged in.

## Steps
1. Open change password, enter current password Mob!Pass2027 and new password Mob!Pass2028, then submit. => A success message equivalent to web is shown.
2. Log out. => The login screen or logged-out state is shown.
3. Log in with password Mob!Pass2027. => Login is rejected.
4. Log in with password Mob!Pass2028. => Login succeeds.
5. Log out and log in at http://localhost with Mob!Pass2028. => Web login succeeds, confirming the change is stored in the shared auth service.

## Notes
Planned (DRIFT-033).
