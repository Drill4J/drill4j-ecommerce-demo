---
id: TC-ACC-04
title: Account route requires sign-in
reqs: ["REQ-ACC-01"]
priority: critical
type: security
layer: e2e
mode: playwright
effort: S
risk: high
automation: ["e2e:checkout-account-and-protection.spec.ts#E2E-016 Protected routes redirect to sign-in when signed out (basket + account)"]
grade: The route guard redirect is browser behaviour and the existing test covers the signed-out redirect for the account page (REQ-ACC-01 known gap; no impact data).
---

## Preconditions
Fresh browser context with no stored token. User acc01.guard.{ts}@example.com exists with password Passw0rd!2026.

## Steps
1. Open http://localhost/account while signed out => The browser is sent to /signin and no email or orders are rendered
2. Sign in as acc01.guard.{ts}@example.com, then open /account => The account page is shown with that email
3. Sign out => The user is signed out
4. Open http://localhost/account again by URL => The browser is sent to /signin and no account data is rendered

## Notes
Known gap (DRIFT-014). May fail until closed.
