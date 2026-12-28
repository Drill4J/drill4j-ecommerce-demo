---
id: TC-CHK-15
title: Review shows all order details including discount and fee
reqs: ["REQ-CHK-06","REQ-CHK-08","REQ-CHK-07"]
priority: high
type: ui
layer: e2e
mode: playwright
effort: M
risk: high
automation: ["e2e:checkout-account-and-protection.spec.ts#C5 Checkout review shows Austin delivery fee"]
grade: C5 covers only the delivery fee on review, leaving address, item lines and discount display unverified, with REQ-CHK-07 a known gap (no impact data).
---

## Preconditions
Logged-in user with 2 x T-20.00 and 1 x T-10.00.

## Steps
1. Complete steps 1 and 2 with the default data. => Review shows Jane Tester, 100 Congress Ave, Austin, 78701 and +1 512 555 0100.
2. Check the item lines. => T-20.00 shows quantity 2 and line total 40.00; T-10.00 shows quantity 1 and line total 10.00.
3. Check the summary before applying a promo. => Delivery fee 5.00, total 55.00, payment 'Cash on Delivery', and no discount line.
4. Apply 'SAVE10'. => A discount line of 5.00 appears and the total is 50.00.
