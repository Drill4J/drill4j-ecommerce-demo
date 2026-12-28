---
id: TC-CHK-11
title: Cash on Delivery is the only payment option
reqs: ["REQ-CHK-04"]
priority: high
type: ui
layer: e2e
mode: playwright
effort: M
risk: high
grade: The sole COD option and the absence of card fields are UI assertions on a payment path that no existing test name verifies (no impact data).
---

## Preconditions
Logged-in user with 1 x T-40.00; step 1 completed.

## Steps
1. Open step 2. => Exactly one option, 'Cash on Delivery (COD)', is shown.
2. Inspect step 2 for card inputs. => No card number, expiry, CVV or cardholder fields exist.
3. Click 'Continue to review' and capture the preview response. => paymentMethod is CASH_ON_DELIVERY.
4. Click Place order and capture the response. => Payment method is CASH_ON_DELIVERY.
