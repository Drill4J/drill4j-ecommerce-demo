---
id: TC-WSH-01
title: Signed-out visitor to /wishlist is redirected to sign-in, including after sign-out
reqs: ["REQ-WSH-01"]
priority: high
type: security
layer: e2e
mode: playwright
effort: M
risk: high
automation: ["e2e:WISHLIST.spec.ts#TC-WSH-01 Signed-out visitor to /wishlist is redirected to sign-in, including after sign-out"]
grade: The auth redirect before and after sign-out is browser routing behaviour, and E2E-016 names only basket and account, not wishlist (no impact data).
---

## Preconditions
Registered user wsh.redirect.<ts>@example.com. Browser has no session.

## Steps
1. Open http://localhost/wishlist. => The browser lands on /signin and no wishlist content is shown.
2. Sign in as wsh.redirect.<ts>@example.com. => Sign-in succeeds.
3. Open http://localhost/wishlist. => The wishlist page is shown with 'Your wishlist is empty.'.
4. Sign out. => The session ends and the UI shows the signed-out state.
5. Open http://localhost/wishlist again. => The browser lands on /signin and no wishlist content is shown.
