---
id: TC-AUT-18
title: Web forms show server errors and stay on the form
reqs: ["REQ-AUT-06"]
priority: high
type: negative
layer: e2e
mode: playwright
effort: M
risk: high
automation: ["e2e:auth.spec.ts#E2E-003 Duplicate sign up is rejected"]
grade: The existing test covers only the duplicate sign-up part, leaving the wrong-password sign-in message and cookie state apparently uncovered (no impact data).
---

## Preconditions
User weberr.<ts>@example.com with password P@ssw0rd_123! exists. Signed out.

## Steps
1. On /signup submit weberr.<ts>@example.com and P@ssw0rd_123! => The duplicate-account message from the 409 response is shown
2. Check the URL, header and cookies => Still on /signup, header shows 'Sign in' and there is no access_token cookie
3. On /signin submit weberr.<ts>@example.com and 'Wr0ng_Pass!' => 'Invalid email or password' is shown
4. Check the URL, header and cookies => Still on /signin, header shows 'Sign in' and there is no access_token cookie
