---
id: TC-PLT-06
title: Using the development default secret logs a warning
reqs: ["REQ-PLT-04"]
priority: high
type: negative
layer: api
mode: api
effort: S
risk: high
grade: An integration test with log capture can check for the default-secret WARN entry and that the secret value is not logged; this is auth-related, REQ-PLT-04 is a known gap and no impact data is available.
---

## Preconditions
AUTH_JWT_SECRET is unset, a development default exists, and logs are captured.

## Steps
1. Initialise the auth token configuration. => Initialisation succeeds.
2. Inspect the captured logs. => A WARN entry states that the default JWT secret is in use.
3. Search the captured logs for the default secret value. => The secret value does not appear.

## Notes
Known gap DRIFT-023: expected to fail until closed. The check that the secret is not logged is a defensive addition.
