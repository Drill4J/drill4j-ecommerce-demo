---
id: TC-CHK-01
title: Three-step checkout with Back preserving entered data
reqs: ["REQ-CHK-01"]
priority: high
type: ui
layer: e2e
mode: playwright
effort: M
risk: medium
grade: Back navigation and field retention (REQ-CHK-01 known gap) are only observable in the browser, and the full-flow e2e title does not cover them (no impact data).
---

## Preconditions
Logged-in new user with no saved addresses; basket has 1 x T-40.00.

## Steps
1. Open http://localhost/checkout. => The Shipping information step is shown, labelled 'Step 1 of 3'.
2. Enter Jane Tester, +1 512 555 0100, 100 Congress Ave, Austin, 78701 and click Continue. => The Payment method step is shown.
3. Click Back. => Step 1 is shown and all five fields hold the entered values.
4. Click Continue, then 'Continue to review'. => The Order review step is shown with a Place order action.
5. Click Back until step 1 is shown. => All five fields still hold the entered values.

## Notes
Known-gap requirement (DRIFT-007, DRIFT-016). May fail until the gap is closed.
