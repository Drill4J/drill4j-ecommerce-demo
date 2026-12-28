---
id: TC-AUT-02
title: Auth service port is taken from SERVER_PORT
reqs: ["REQ-AUT-01"]
priority: low
type: integration
layer: manual
mode: api
effort: M
risk: low
grade: The SERVER_PORT override is deterministically checked by restarting the service and probing both ports, so exploration adds nothing (no impact data).
---

## Preconditions
Auth service is stopped. Ports 8081 and 8099 are free.

## Steps
1. Start auth with SERVER_PORT=8099 => The process starts and listens on 8099
2. POST http://localhost:8099/auth/signup with aut01p.<ts>@example.com and P@ssw0rd_123! => 201
3. Send the same request to http://localhost:8081/auth/signup => Connection is refused
4. Stop auth and restart it with SERVER_PORT=8081 => Auth listens on 8081
