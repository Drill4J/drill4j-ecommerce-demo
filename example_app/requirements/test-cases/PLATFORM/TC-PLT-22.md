---
id: TC-PLT-22
title: Auth service application context starts
reqs: ["REQ-PLT-01"]
priority: low
type: integration
layer: unit
mode: unit
effort: S
risk: low
automation: ["java:AuthApplicationTests#contextLoads"]
grade: Existing test covers it; no impact data.
---

## Preconditions
Auth module built; no external services.

## Steps
1. Start the auth Spring application context in a test => The context loads without errors

## Notes
Derived from an existing test that no designed case covered (Grader orphan pass, resolved by adding the case instead of ignoring the test).
