---
id: TC-AUT-17
title: Web forms require email and password with email input type
reqs: ["REQ-AUT-06"]
priority: medium
type: ui
layer: e2e
mode: playwright
effort: M
risk: medium
grade: Native browser validation and the absence of auth requests are only observable in the browser (no impact data).
---

## Preconditions
Signed out.

## Steps
1. Open /signin and inspect both inputs => Email has type 'email' and both inputs are required
2. Submit the empty sign-in form => Browser validation blocks submission and no auth request is sent
3. Enter 'not-an-email' and P@ssw0rd_123!, then submit => Browser validation flags Email and no auth request is sent
4. Open /signup and inspect both inputs => Email has type 'email' and both inputs are required
5. Enter req.<ts>@example.com, leave Password empty and submit => Browser validation flags Password and no auth request is sent
6. Click the link to sign-in => URL becomes /signin
