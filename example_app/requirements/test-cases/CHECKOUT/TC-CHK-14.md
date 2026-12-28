---
id: TC-CHK-14
title: Preview failure keeps the user on step 2 with the message
reqs: ["REQ-CHK-05","REQ-CHK-10"]
priority: high
type: negative
layer: e2e
mode: playwright
effort: M
risk: medium
grade: Staying on step 2 with the error message, including the two-tab empty-basket change, is a UI behaviour that existing API and service tests do not observe (no impact data).
---

## Preconditions
Logged-in user with 1 x T-10.00; a second tab is available.

## Steps
1. Complete step 1 with the default data and click 'Continue to review' on step 2. => The preview returns 400; step 2 remains with 'Order total is below the minimum of 25.00'.
2. In the second tab, remove all basket items. => The basket is empty.
3. In the first tab, click 'Continue to review' again. => The preview returns 400; step 2 remains with 'Basket is empty'.
