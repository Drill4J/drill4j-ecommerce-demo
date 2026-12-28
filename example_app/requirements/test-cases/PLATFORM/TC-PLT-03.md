---
id: TC-PLT-03
title: Preflight from default origins succeeds without authentication for all allowed methods
reqs: ["REQ-PLT-03"]
priority: high
type: integration
layer: api
mode: api
effort: S
risk: medium
grade: Preflight status and CORS headers are directly observable at the HTTP boundary (no impact data).
---

## Preconditions
Backend running with CORS_ALLOWED_ORIGINS unset.

## Steps
1. Send OPTIONS /api/v1/orders with Origin: http://localhost:5173 and Access-Control-Request-Method: GET, without an Authorization header. => 2xx response with Access-Control-Allow-Origin: http://localhost:5173.
2. Repeat the preflight with Origin: http://127.0.0.1:5173. => 2xx response with Access-Control-Allow-Origin: http://127.0.0.1:5173.
3. Send preflights to /api/v1/basket/items/1 from http://localhost:5173, requesting GET, POST, PATCH, DELETE and OPTIONS in turn. => Each response is 2xx and Access-Control-Allow-Methods includes the requested method.

## Notes
DRIFT-037 is linked to this requirement.
