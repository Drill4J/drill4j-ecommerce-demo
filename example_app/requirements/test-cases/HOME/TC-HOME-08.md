---
id: TC-HOME-08
title: Signed-in header shows the user email linking to the account page, and Sign out
reqs: ["REQ-HOME-03"]
priority: high
type: functional
layer: e2e
mode: playwright
effort: M
risk: high
grade: Auth-dependent header state and sign-out are user-visible, and no existing test name clearly verifies the email link or header changes (no impact data).
---

## Preconditions
A new user home.nav+<timestamp>@example.com with password Passw0rd!2027 is registered and currently signed out.

## Steps
1. Open http://localhost/ and click "Sign in". => The sign-in page is shown.
2. Sign in as home.nav+<timestamp>@example.com with password Passw0rd!2027. => Sign-in succeeds and the header shows the user's email.
3. Inspect the header. => Home, Products, Wishlist, Basket (N), the email and Sign out are visible; Sign in is not shown.
4. Click the email in the header. => The URL path is `/account`.
5. Click "Sign out". => The header shows Sign in; the email and Sign out are gone; Home, Products, Wishlist and Basket (N) remain.
