---
id: TC-CHK-24
title: Total formula holds from preview through review to confirmation
reqs: ["REQ-CHK-09","REQ-CHK-11"]
priority: critical
type: integration
layer: e2e
mode: playwright
effort: L
risk: high
automation: ["e2e:checkout-account-and-protection.spec.ts#C4 Enter valid promo SAVE10 and place discounted order"]
grade: C4 covers discounted placement in part, but its name does not show that totals match from review through the stored order, with REQ-CHK-11 a known gap (no impact data).
---

## Preconditions
Logged-in user with 3 x T-20.00; city Dallas.

## Steps
1. Reach the review step and apply 'SAVE10'. => Discount 6.00, fee 6.50, total 60.50.
2. Click Place order. => The confirmation shows total 60.50.
3. GET the created order. => totalAmount 60.50, discountAmount 6.00, deliveryFee 6.50, promo code SAVE10.
4. Open the basket. => It is empty.
