---
id: TC-CHK-03
title: Direct visit with a filled basket never flashes the empty-basket message
reqs: ["REQ-CHK-01"]
priority: medium
type: ui
layer: e2e
mode: playwright
effort: S
risk: medium
grade: The absence of an empty-basket flash (REQ-CHK-01 known gap) can be checked with one delayed-request browser test (no impact data).
---

## Preconditions
Logged-in user with 1 x T-40.00 in basket; test tool can delay the basket GET response by 3 s.

## Steps
1. Delay the basket request by 3 s and open http://localhost/checkout directly. => The empty-basket message is not shown while loading.
2. Wait for the basket response. => 'Step 1 of 3' is shown.
3. Check the page text. => The empty-basket message is absent.

## Notes
Known-gap requirement.
