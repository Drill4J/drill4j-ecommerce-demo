---
id: TC-AUT-03
title: Valid sign-up returns 201, user data, token and cookie
reqs: ["REQ-AUT-02"]
priority: critical
type: functional
layer: api
mode: api
effort: S
risk: high
automation: ["java:AuthControllerWebMvcTest#signUpShouldReturnCreatedForValidPayload","java:AuthServiceTest#signUpShouldReturnTokenForNewUser","java:AuthServiceTest#signUpShouldSucceedWithValidEmailAndPasswordUnderPolicy"]
grade: Existing tests cover the 201 response and token issue, but their names do not show that the cookie or the verify round trip is checked (no impact data).
---

## Preconditions
Auth is running. The email aut02.<ts>@example.com is unused.

## Steps
1. POST /auth/signup with email aut02.<ts>@example.com and password P@ssw0rd_123! => Status 201
2. Inspect the response body => userId and token are non-empty and email equals aut02.<ts>@example.com
3. Inspect the Set-Cookie header => An access_token cookie is set with a non-empty value
4. POST /auth/verify with 'Authorization: Bearer <token>' => 200 with the same userId and email
