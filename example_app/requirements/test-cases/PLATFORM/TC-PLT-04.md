---
id: TC-PLT-04
title: CORS_ALLOWED_ORIGINS replaces the default origins and others are refused
reqs: ["REQ-PLT-03"]
priority: high
type: security
layer: api
mode: api
effort: M
risk: high
grade: Refusing unlisted origins is a security boundary that needs an application context configured with CORS_ALLOWED_ORIGINS (no impact data).
---

## Preconditions
Backend restarted with CORS_ALLOWED_ORIGINS=http://shop.example.test.

## Steps
1. Send OPTIONS /api/v1/orders with Origin: http://shop.example.test and Access-Control-Request-Method: GET. => 2xx response with Access-Control-Allow-Origin: http://shop.example.test.
2. Repeat with Origin: http://localhost:5173. => The response has no Access-Control-Allow-Origin header.
3. Repeat with Origin: http://evil.example.test. => The response has no Access-Control-Allow-Origin header.
