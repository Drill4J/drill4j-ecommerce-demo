---
id: TC-CHK-16
title: Review omits the fee line when delivery is free
reqs: ["REQ-CHK-06","REQ-CHK-08"]
priority: medium
type: boundary
layer: e2e
mode: playwright
effort: S
risk: high
grade: Omission of the fee and discount lines on a priced order is visible only on the review screen (no impact data).
---

## Preconditions
Logged-in user with 1 x T-150.00.

## Steps
1. Complete steps 1 and 2 with the default data. => The review step is shown.
2. Check the summary lines. => Neither a delivery fee line nor a discount line is shown.
3. Check the total. => Total is 150.00.
