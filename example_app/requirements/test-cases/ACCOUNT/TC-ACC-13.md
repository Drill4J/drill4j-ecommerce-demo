---
id: TC-ACC-13
title: Address operations reject missing or invalid tokens
reqs: ["REQ-ACC-02"]
priority: high
type: security
layer: api
mode: api
effort: S
risk: high
grade: Missing and invalid token handling is an authentication behaviour visible through HTTP status codes (no impact data).
---

## Preconditions
User acc02.auth.{ts}@example.com has one saved address with a known id.

## Steps
1. List addresses with no Authorization header => 401; no address data
2. Create a complete address with token 'Bearer invalid.token.value' => 401
3. Delete the known id with no Authorization header => 401
4. List addresses with the user's valid token => Only the original address is present

## Notes
401 for address endpoints is an assumption.
