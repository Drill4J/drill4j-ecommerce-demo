---
id: TC-AUT-27
title: CORS preflight is not authenticated
reqs: ["REQ-AUT-09"]
priority: high
type: integration
layer: api
mode: api
effort: S
risk: high
grade: Preflight status and CORS headers are observable with direct HTTP requests, with REQ-AUT-09 currently a known gap (no impact data).
---

## Preconditions
Backend is running. http://localhost is an allowed origin.

## Steps
1. Send OPTIONS <backend>/api/basket with Origin: http://localhost, Access-Control-Request-Method: GET, Access-Control-Request-Headers: authorization and no Authorization header => 2xx status, not 401
2. Inspect the response headers => Access-Control-Allow-Origin permits http://localhost and Authorization is an allowed header
3. Send GET <backend>/api/basket with the same Origin and no Authorization header => 401 'Missing Authorization header'

## Notes
REQ-AUT-09 is a known gap. This case may fail until the gap is closed.
