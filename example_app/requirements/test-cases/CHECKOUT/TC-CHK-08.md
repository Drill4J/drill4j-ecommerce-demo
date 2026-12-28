---
id: TC-CHK-08
title: Saved-address selector is hidden without addresses and Save stores one
reqs: ["REQ-CHK-03"]
priority: high
type: functional
layer: e2e
mode: playwright
effort: M
risk: medium
grade: The selector and Save checkbox are checkout UI behaviour, while C6 saves the address from Account instead (no impact data).
---

## Preconditions
Logged-in new user with no saved addresses; basket has 1 x T-40.00.

## Steps
1. Open checkout step 1. => No saved-address selector is shown.
2. Enter the default shipping data, check 'Save this address for later' and click Continue. => Step 2 is shown.
3. Reload http://localhost/checkout. => The selector is shown with the Austin address preselected.
4. Check the five fields. => They hold Jane Tester, +1 512 555 0100, 100 Congress Ave, Austin, 78701.
