---
id: TC-AUT-15
title: Web sign-up signs the user in and goes to products
reqs: ["REQ-AUT-06"]
priority: critical
type: functional
layer: e2e
mode: playwright
effort: S
risk: high
automation: ["e2e:auth.spec.ts#E2E-002 Sign up and sign in (web)","e2e:auth.spec.ts#C11 Signup with valid credentials under new rules"]
grade: Existing web sign-up tests cover the main flow, though their names do not confirm the sign-up link or cookie checks (no impact data).
---

## Preconditions
Signed out. The email web.<ts>@example.com is unused.

## Steps
1. Open http://localhost/signin => Email and Password fields and a link to sign-up are shown
2. Click the sign-up link => Sign-up form opens with Email, Password and a link to sign-in
3. Enter web.<ts>@example.com and P@ssw0rd_123!, then submit => URL becomes /products
4. Check the header => web.<ts>@example.com is shown
5. Inspect the browser cookies => An access_token cookie exists
