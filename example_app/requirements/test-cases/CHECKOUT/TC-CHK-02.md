---
id: TC-CHK-02
title: Empty-basket message on direct visit appears only after the basket loads
reqs: ["REQ-CHK-01"]
priority: medium
type: negative
layer: e2e
mode: playwright
effort: M
risk: medium
grade: Delaying the basket request makes the loading-state message deterministic to assert in the browser for this REQ-CHK-01 known gap (no impact data).
---

## Preconditions
Logged-in new user with an empty basket; test tool can delay the basket GET response by 3 s.

## Steps
1. Delay the basket request by 3 s and open http://localhost/checkout directly. => While the request is pending, 'Your basket is empty. Add products before checkout.' is not shown.
2. Wait for the basket response. => 'Your basket is empty. Add products before checkout.' is shown.
3. Inspect the page for checkout actions. => No Place order action is available.

## Notes
Known-gap requirement. Expected to fail until the gap is closed.
