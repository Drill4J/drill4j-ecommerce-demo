---
id: TC-PLT-19
title: Sign-in, sign-up and password forms show errors inside the form
reqs: ["REQ-PLT-11"]
priority: high
type: ui
layer: e2e
mode: playwright
effort: M
risk: high
grade: Error placement inside auth forms is a known-gap UI behaviour that the duplicate sign-up test's name does not show it verifies (no impact data).
---

## Preconditions
SPA at http://localhost. User plt11-<ts>@example.test is registered and signed out.

## Steps
1. Submit sign-in with that email and password Wrong!999. => A server error is visible inside the sign-in form container.
2. Submit sign-up with the already registered email and password Passw0rd!23. => A server error is visible inside the sign-up form container.
3. Submit sign-up with email 'not-an-email' and an empty password. => Validation error text is visible inside the sign-up form container.
4. Sign in correctly, open the password form and submit current password Wrong!999 with new password NewPassw0rd!45. => A server error is visible inside the password form container.
5. Submit the password form with all fields empty. => Validation error text is visible inside the password form container.

## Notes
Known gap DRIFT-027: expected to fail until closed.
