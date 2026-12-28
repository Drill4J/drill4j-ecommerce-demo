---
id: TC-AUT-01
title: Auth service runs as a separate process and loses all users on restart
reqs: ["REQ-AUT-01"]
priority: high
type: integration
layer: api
mode: api
effort: L
risk: high
grade: Separate-process ownership and user loss on restart need process control plus HTTP calls against the running service (no impact data).
---

## Preconditions
Full stack is running. The auth process can be restarted independently. SERVER_PORT is 8081.

## Steps
1. List the listening processes and find the owner of port 8081 => The auth service's own process listens on 8081, with a PID different from the backend's
2. POST http://localhost:8081/auth/signup with email aut01.<ts>@example.com and password P@ssw0rd_123! => 201 with userId, email and token
3. POST /auth/signin with the same credentials => 200 with the same userId
4. Stop only the auth process and start it again => Auth is listening on 8081 again and the backend process keeps its PID
5. POST /auth/signin with the same credentials => 400 'Invalid email or password'
6. POST /auth/signup with the same email and password => 201, confirming the earlier user was removed
