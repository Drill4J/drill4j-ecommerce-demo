---
id: TC-PLT-05
title: AUTH_JWT_SECRET overrides the development secret
reqs: ["REQ-PLT-04"]
priority: critical
type: security
layer: unit
mode: unit
effort: S
risk: high
grade: Secret override and signature verification can be tested on the token component, with the known gap leaving the target behaviour unchanged (no impact data).
---

## Preconditions
Token component testable with a configurable secret and captured logs.

## Steps
1. Initialise the token component with AUTH_JWT_SECRET=unit-test-secret-A-0123456789-abcdefgh and issue a token for plt04@example.test. => The token signature verifies with that secret.
2. Verify the same token with the development default secret. => Signature verification fails.
3. Inspect the captured initialisation logs. => No warning about using the default secret is present.

## Notes
Known gap DRIFT-023: expected to fail until closed.
