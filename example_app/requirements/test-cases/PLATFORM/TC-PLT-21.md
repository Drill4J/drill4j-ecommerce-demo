---
id: TC-PLT-21
title: Restarting the services clears all in-memory state
reqs: ["REQ-PLT-12"]
priority: medium
type: functional
layer: manual
mode: manual-exploratory
effort: L
risk: medium
grade: Verifying state loss requires controlled restarts of each service between multi-feature checks, which is costly to script (no impact data).
---

## Preconditions
Auth and backend running. plt12-<ts>@example.test can be registered.

## Steps
1. Register and sign in, then create one order, one saved address, one wishlist item and one remaining basket item. => Each is returned by its GET endpoint.
2. Restart backend only, then GET the basket, orders, addresses and wishlist with a valid token. => All four are empty.
3. Restart auth, then sign in with the same email and password. => Sign-in is rejected because the user no longer exists.
4. Register the same email again. => Registration succeeds.

## Notes
DRIFT-002 is linked to this requirement.
