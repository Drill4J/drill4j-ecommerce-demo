---
id: TC-MOB-09
title: Change password with a wrong current password is rejected on a device
reqs: ["REQ-MOB-02"]
priority: high
type: negative
layer: mobile
mode: deferred
effort: M
risk: high
grade: Wrong-current-password rejection is auth-critical but requires the planned mobile change-password screen (no impact data).
---

## Preconditions
Run on iOS and on Android. User mob.pwdneg.<timestamp>@example.com with password Mob!Pass2027 is logged in.

## Steps
1. Open change password, enter current password Wrong!Pass000 and new password Mob!Pass2028, then submit. => The change is rejected with an error equivalent to web.
2. Log out and log in with Mob!Pass2028. => Login is rejected.
3. Log in with Mob!Pass2027. => Login succeeds, so the password is unchanged.
