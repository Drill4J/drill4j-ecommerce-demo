---
id: TC-CHK-07
title: Server validation error text is shown in the checkout form
reqs: ["REQ-CHK-02"]
priority: medium
type: negative
layer: e2e
mode: playwright
effort: M
risk: medium
grade: Request interception lets the browser test assert that server error text appears in the form, which is part of the REQ-CHK-02 known gap (no impact data).
---

## Preconditions
Logged-in user with 1 x T-40.00; test tool can modify outgoing requests.

## Steps
1. Complete step 1 with valid data and continue to step 2. => Step 2 is shown.
2. Set up interception that replaces city with '   ' in the preview request, then click 'Continue to review'. => The server responds 400 naming city.
3. Observe the checkout form. => The server's error text is visible and the review step is not shown.

## Notes
Known-gap requirement.
