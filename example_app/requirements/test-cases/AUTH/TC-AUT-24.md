---
id: TC-AUT-24
title: Backend rejects unauthenticated and invalid requests with the specified 401 messages
reqs: ["REQ-AUT-09"]
priority: critical
type: security
layer: api
mode: api
effort: S
risk: high
grade: The backend's exact 401 messages are an HTTP contract in known gap REQ-AUT-09 (no impact data).
---

## Preconditions
Backend and auth are running. A valid token for be401.<ts>@example.com is available.

## Steps
1. GET <backend>/api/basket with the valid Bearer token => 200
2. GET it without an Authorization header => 401 'Missing Authorization header'
3. GET it with 'Authorization: Basic dXNlcjpwYXNz' => 401 'Authorization header must be a Bearer token'
4. GET it with 'Authorization: Bearer abc.def.ghi' => 401 'Invalid or expired token'
5. GET it with the valid token after changing the first character of its signature => 401 'Invalid or expired token'

## Notes
REQ-AUT-09 is a known gap. This case may fail until the gap is closed.
