---
id: TC-BSK-25
title: A failed removal shows a message and keeps the line
reqs: ["REQ-BSK-08"]
priority: high
type: negative
layer: e2e
mode: playwright
effort: M
risk: medium
grade: Known gap: the error message and retained line after a failed DELETE can be tested deterministically with request interception; no impact data.
---

## Preconditions
User bsk08.del.<timestamp>@example.com is signed in on /basket with P1 quantity 2. The test can intercept network requests.

## Steps
1. Force DELETE to fail as a network error and click 'Remove' => An error message appears next to the action and the P1 line remains.
2. Force DELETE to return 404 and click 'Remove' => An error message appears next to the action.
3. Reload /basket with the interception still on DELETE only => P1 with quantity 2 is shown.
4. Force DELETE to return 500 and click 'Remove' => An error message appears next to the action, the P1 line remains and the header shows 'Basket (2)'.

## Notes
Known gap (DRIFT-005). Expected to fail until the gap is closed.
