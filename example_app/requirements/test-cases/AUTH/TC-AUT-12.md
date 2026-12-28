---
id: TC-AUT-12
title: JWT lifetime and cookie max-age follow AUTH_JWT_TTL_SECONDS
reqs: ["REQ-AUT-04"]
priority: medium
type: boundary
layer: unit
mode: unit
effort: M
risk: high
grade: TTL configuration and cookie Max-Age can be checked by starting test contexts with different properties, with REQ-AUT-04 currently a known gap (no impact data).
---

## Preconditions
Auth application context can be started with test configuration.

## Steps
1. Start the context with AUTH_JWT_TTL_SECONDS unset and sign up ttl1.<ts>@example.com => access_token cookie Max-Age is 86400 and equals exp - iat
2. Restart the context with AUTH_JWT_TTL_SECONDS=120 and sign up ttl2.<ts>@example.com => exp - iat equals 120
3. Inspect the sign-up access_token cookie => Max-Age is 120

## Notes
REQ-AUT-04 is a known gap. Expected to fail until the gap is closed.
