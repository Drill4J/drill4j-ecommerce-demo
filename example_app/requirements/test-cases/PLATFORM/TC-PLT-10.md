---
id: TC-PLT-10
title: Unexpected exceptions return the documented shape in both services
reqs: ["REQ-PLT-05"]
priority: medium
type: negative
layer: unit
mode: api
effort: M
risk: medium
grade: A WebMvc test with a throwing dependency in each service can check the known-gap 500 body and absence of leaked internals (no impact data).
---

## Preconditions
Web-layer tests for backend and auth with one service dependency each mocked to throw RuntimeException('boom-plt05').

## Steps
1. Call a backend endpoint that uses the throwing dependency. => 500 JSON of the form {"message": ...}.
2. Call an auth endpoint that uses the throwing dependency. => 500 JSON with 'code' and 'message'.
3. Inspect both response bodies. => Neither contains a stack trace, an exception class name or 'boom-plt05'.

## Notes
Known gap DRIFT-020: expected to fail until closed. Hiding exception details is a defensive addition.
