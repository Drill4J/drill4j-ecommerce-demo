---
id: TC-PLT-22
title: Auth service application context starts
reqs: ["REQ-PLT-01"]
priority: low
type: integration
layer: api
mode: api
effort: S
risk: low
grade: A single Spring context-load integration test covers this, and no listed test name clearly verifies auth service startup; no impact data is available.
---

## Preconditions
Auth module built; no external services.

## Steps
1. Start the auth Spring application context in a test => The context loads without errors

## Notes
Derived from an existing test that no designed case covered (Grader orphan pass, resolved by adding the case instead of ignoring the test).
