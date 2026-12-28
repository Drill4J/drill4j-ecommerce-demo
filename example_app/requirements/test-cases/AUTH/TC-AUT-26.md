---
id: TC-AUT-26
title: Backend maps auth service 5xx responses to 503
reqs: ["REQ-AUT-09"]
priority: high
type: negative
layer: unit
mode: unit
effort: M
risk: high
grade: Stubbing the verify client is the reliable way to force 500, 502 and 503 and confirm the handler is not invoked, with REQ-AUT-09 a known gap (no impact data).
---

## Preconditions
Backend authentication filter is under test with a stubbed auth client.

## Steps
1. Stub verify to answer 500 and send a protected request with 'Bearer test-token' => 503 'Auth service unavailable' and the handler is not invoked
2. Stub verify to answer 502 and repeat => 503 'Auth service unavailable' and the handler is not invoked
3. Stub verify to answer 503 and repeat => 503 'Auth service unavailable' and the handler is not invoked

## Notes
REQ-AUT-09 is a known gap. This case may fail until the gap is closed.
