---
id: TC-AUT-16
title: Web sign-in goes to products by default
reqs: ["REQ-AUT-06"]
priority: critical
type: functional
layer: e2e
mode: playwright
effort: S
risk: high
automation: ["e2e:auth.spec.ts#E2E-002 Sign up and sign in (web)"]
grade: The existing web test covers sign-in, though its name does not confirm the default /products destination or the cookie check (no impact data).
---

## Preconditions
User websi.<ts>@example.com with password P@ssw0rd_123! exists. Browser is signed out.

## Steps
1. Open http://localhost/signin directly => Sign-in form is shown
2. Enter websi.<ts>@example.com and P@ssw0rd_123!, then submit => URL becomes /products
3. Check the header => websi.<ts>@example.com is shown
4. Inspect the browser cookies => An access_token cookie exists
