---
id: TC-CHK-23
title: Free delivery threshold applies to the subtotal after discount
reqs: ["REQ-CHK-08","REQ-CHK-09"]
priority: high
type: boundary
layer: api
mode: api
effort: M
risk: high
grade: The free-delivery boundary after discount affects charged totals and no existing test name covers it (no impact data).
---

## Preconditions
Authenticated user; the basket is reset before each step; city Austin.

## Steps
1. Preview 1 x T-149.99 with no promo. => deliveryFee 5.00, totalAmount 154.99.
2. Preview 1 x T-150.00 with no promo. => deliveryFee 0.00, totalAmount 150.00.
3. Preview 1 x T-155.00 with FLAT5. => deliveryFee 0.00, totalAmount 150.00.
4. Preview 1 x T-160.00 with SAVE10. => discountAmount 16.00, deliveryFee 5.00, totalAmount 149.00.
