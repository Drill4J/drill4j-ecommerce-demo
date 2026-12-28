---
id: TC-JRN-09
title: Journey 9: User changes their password and keeps shopping with the new one
reqs: ["REQ-ACC-01","REQ-ACC-03","REQ-AUT-03","REQ-AUT-07","REQ-BSK-07","REQ-PLT-11"]
priority: high
type: integration
layer: manual
mode: playwright
effort: M
risk: high
automation: ["e2e:auth.spec.ts#C10 Change password sign out and sign in with new password","java:AuthChangePasswordIntegrationTest#changePasswordShouldReturn200AndAllowSignInWithNewPassword"]
grade: C10 covers the successful password change in the UI, but by its name not the wrong current password, old password rejection or basket retention (no impact data; known gaps REQ-ACC-01/03, REQ-AUT-07, REQ-BSK-07 and REQ-PLT-11).
---

## Preconditions
Unused email explorer+j09-<ts>@example.com.

## Steps
1. Register the user, add 1 unit of the first product to the basket and open the account page. => The account page offers password change.
2. Submit a change using current password 'Wrong-pass1' and new password 'N3wPassw0rd!45'. => A visible error appears next to the form and the password is not changed.
3. Submit a change using current password 'Passw0rd!23' and new password 'N3wPassw0rd!45'. => A success message is shown.
4. Sign out and sign in with 'Passw0rd!23'. => Sign-in is rejected with a visible error.
5. Sign in with 'N3wPassw0rd!45'. => Sign-in succeeds.
6. Open the basket. => The line added before the password change is still there.

## Notes
Password change is a known gap. Watch for unmasked passwords, fields not cleared after submission and messages that reveal too much.
