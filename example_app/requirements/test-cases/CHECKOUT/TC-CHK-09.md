---
id: TC-CHK-09
title: Address is not saved when Save is unchecked
reqs: ["REQ-CHK-03"]
priority: low
type: negative
layer: e2e
mode: playwright
effort: S
risk: low
grade: A short browser test can confirm that no selector appears after reloading with Save unchecked (no impact data).
---

## Preconditions
Logged-in new user with no saved addresses; basket has 1 x T-40.00.

## Steps
1. Enter the default shipping data, leave 'Save this address for later' unchecked and click Continue. => Step 2 is shown.
2. Reload http://localhost/checkout. => Step 1 is shown.
3. Check for the saved-address selector. => No selector is shown.
