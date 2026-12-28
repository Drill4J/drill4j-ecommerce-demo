---
id: TC-AUT-25
title: Backend returns 503 when the auth service is unreachable
reqs: ["REQ-AUT-09"]
priority: high
type: integration
layer: api
mode: api
effort: L
risk: high
grade: The 503 on a real auth outage requires stopping and restarting the service around backend calls, with REQ-AUT-09 currently a known gap (no impact data).
---

## Preconditions
Backend and auth are running. A valid token for down.<ts>@example.com is available.

## Steps
1. GET <backend>/api/basket with the token => 200
2. Stop the auth process => Port 8081 refuses connections
3. GET <backend>/api/basket with the same token => 503 'Auth service unavailable'
4. Start the auth service again => Auth listens on 8081

## Notes
REQ-AUT-09 is a known gap. This case may fail until the gap is closed.
