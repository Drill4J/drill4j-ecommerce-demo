---
id: TC-BSK-24
title: A failed quantity update shows a message and does not silently revert
reqs: ["REQ-BSK-08"]
priority: high
type: negative
layer: e2e
mode: playwright
effort: M
risk: medium
grade: Known gap: visible feedback for failed PATCH requests can be tested deterministically with request interception; no impact data.
---

## Preconditions
User bsk08.upd.<timestamp>@example.com is signed in on /basket with P1 quantity 2. The test can intercept network requests.

## Steps
1. Force PATCH to fail as a network error, set quantity to 3 and commit => An error message appears next to the quantity field.
2. Inspect the field and totals => Any restored or unsaved value is explained by the visible message, and nothing changes silently.
3. Force PATCH to return 404, set quantity to 4 and commit => An error message appears next to the field.
4. Force PATCH to return 500, set quantity to 5 and commit => An error message appears next to the field.
5. Remove the interception and reload /basket => P1 quantity is 2, matching the server state.

## Notes
Known gap (DRIFT-005). Expected to fail until the gap is closed.
