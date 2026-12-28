---
id: TC-CHK-20
title: Only the applied promo code is sent on Place order
reqs: ["REQ-CHK-07","REQ-CHK-09","REQ-CHK-11"]
priority: critical
type: negative
layer: e2e
mode: playwright
effort: L
risk: high
grade: Which promo code the UI sends after rejected or unapplied input is browser behaviour that C4's happy path does not verify, with REQ-CHK-07 and REQ-CHK-11 known gaps (no impact data).
---

## Preconditions
Logged-in user with 1 x T-100.00; on the review step with city Austin.

## Steps
1. Apply 'SAVE10'. => Discount 10.00, total 95.00.
2. Enter 'NOPE123' and apply it. => 'Invalid promo code: NOPE123' is shown and the total stays 95.00.
3. Type 'SAVE20MIN' in the promo input without applying it. => The total stays 95.00.
4. Click Place order and capture the request. => The request sends promoCode SAVE10.
5. Check the confirmation and the stored order. => Total is 95.00, promo code SAVE10 and discount 10.00.

## Notes
Known-gap requirement. Expected to fail until the gap is closed.
