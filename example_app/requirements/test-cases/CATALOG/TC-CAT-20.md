---
id: TC-CAT-20
title: Rejected add from the list shows a visible error
reqs: ["REQ-CAT-05"]
priority: high
type: negative
layer: e2e
mode: playwright
effort: M
risk: high
grade: The visible error and unchanged basket after a rejected add need a stubbed browser test (REQ-CAT-05 known gap).
---

## Preconditions
New signed-in user with an empty basket; the add-to-basket request can be stubbed to return the backend's stock-limit rejection.

## Steps
1. Open http://localhost and enable the rejection stub. => The product list is shown.
2. Click 'Add to basket' on 'Wireless Mouse'. => A visible error message about the rejected add is shown.
3. Check the header and open the basket. => The count is unchanged and the basket is empty.

## Notes
Known-gap requirement (DRIFT-005): tests the target behaviour and is expected to fail until the gap is closed.
