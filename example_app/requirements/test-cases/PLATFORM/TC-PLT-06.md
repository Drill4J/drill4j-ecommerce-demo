---
id: TC-PLT-06
title: Using the development default secret logs a warning
reqs: ["REQ-PLT-04"]
priority: high
type: negative
layer: unit
mode: unit
effort: S
risk: high
grade: The default-secret warning and non-disclosure of the secret are checked by log capture at initialisation, and this is a known gap (no impact data).
---

## Preconditions
AUTH_JWT_SECRET is unset, a development default exists, and logs are captured.

## Steps
1. Initialise the auth token configuration. => Initialisation succeeds.
2. Inspect the captured logs. => A WARN entry states that the default JWT secret is in use.
3. Search the captured logs for the default secret value. => The secret value does not appear.

## Notes
Known gap DRIFT-023: expected to fail until closed. The check that the secret is not logged is a defensive addition.
