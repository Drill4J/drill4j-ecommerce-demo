---
id: TC-AUT-21
title: Rejected token signs the user out and redirects
reqs: ["REQ-AUT-08"]
priority: high
type: negative
layer: e2e
mode: playwright
effort: M
risk: high
grade: Sign-out and redirect after a rejected token are visible UI and cookie behaviour in known gap REQ-AUT-08 (no impact data).
---

## Preconditions
User rej.<ts>@example.com is signed in.

## Steps
1. Replace the access_token cookie value with 'invalid.token.value' => Cookie is updated
2. Navigate to /account => A protected request returns 401
3. Observe the URL and header => URL is /signin and the header shows 'Sign in'
4. Inspect the browser cookies => The rejected access_token cookie is removed
5. Sign in with rej.<ts>@example.com and P@ssw0rd_123! => Returns to /account

## Notes
REQ-AUT-08 is a known gap. Expected to fail until the gap is closed.
