---
id: TC-PLT-02
title: Setup docs list the environment variables and each app runs independently
reqs: ["REQ-PLT-02"]
priority: high
type: functional
layer: manual
mode: manual-exploratory
effort: L
risk: medium
grade: Following the setup docs and starting each app on its own requires reading and process control, and the documentation is a known gap (no impact data).
---

## Preconditions
Clean checkout, no application processes running, and only the repository documentation used.

## Steps
1. Search the setup docs for AUTH_BASE_URL, AUTH_JWT_SECRET, AUTH_JWT_TTL_SECONDS, CORS_ALLOWED_ORIGINS and SERVER_PORT. => All five variables are listed with their purpose.
2. Read the setup guide's startup sequence. => It says to start auth before making protected backend calls, and gives setup and run commands for each app.
3. Start only auth using its documented command. => Auth starts and listens on its documented port.
4. Stop auth, then start only backend using its documented command. => Backend starts, and GET http://localhost:8080/api/v1/products returns 200.
5. Stop backend, then start only frontend using its documented command. => The frontend dev server starts and serves the SPA page at its documented URL.

## Notes
Known gap DRIFT-018: expected to fail until closed.
