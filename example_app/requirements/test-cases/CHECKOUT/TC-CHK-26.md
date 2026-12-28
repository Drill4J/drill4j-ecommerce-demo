---
id: TC-CHK-26
title: Promo that drops the total below the minimum is rejected
reqs: ["REQ-CHK-10","REQ-CHK-07"]
priority: high
type: negative
layer: api
mode: api
effort: M
risk: high
grade: A promo pushing the total below the minimum is a distinct money rule that no existing test name covers, with REQ-CHK-07 a known gap (no impact data).
---

## Preconditions
Authenticated user with 1 x T-20.00; city Austin.

## Steps
1. Preview with no promo. => 200 with totalAmount 25.00.
2. Preview with SAVE10. => 400 'Order total is below the minimum of 25.00'.
3. POST /orders with FLAT5. => 400 with the same message.
4. GET the orders and basket. => No order exists and the basket has 1 x T-20.00.
