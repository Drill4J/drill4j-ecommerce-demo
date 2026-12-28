---
id: TC-AUT-22
title: Expired session signs the user out and redirects
reqs: ["REQ-AUT-08"]
priority: high
type: negative
layer: e2e
mode: playwright
effort: L
risk: high
grade: Session expiry needs a short token lifetime and a timed browser flow, and REQ-AUT-08 is a known gap (no impact data).
---

## Preconditions
Auth runs with AUTH_JWT_TTL_SECONDS=10. User exp.<ts>@example.com exists.

## Steps
1. Sign in as exp.<ts>@example.com and open /products => The header shows the email
2. Wait 15 seconds => The token lifetime has passed
3. Navigate to /wishlist => Redirected to /signin
4. Check the header and cookies => Header shows 'Sign in' and there is no access_token cookie

## Notes
REQ-AUT-08 is a known gap. Expected to fail until the gap is closed.
