---
id: TC-CHK-17
title: Valid promo codes calculate the correct discount
reqs: ["REQ-CHK-07","REQ-CHK-09"]
priority: critical
type: functional
layer: api
mode: api
effort: M
risk: high
automation: ["java:OrderFlowIntegrationTest#previewAndPlaceWithPromoCodeShouldReduceTotal","java:OrderServiceTest#previewOrderShouldApplyValidPercentOffPromo"]
grade: Existing tests cover a valid promo reduction, but their names do not show FLAT5, SAVE20MIN or code normalisation, with REQ-CHK-07 a known gap (no impact data).
---

## Preconditions
Authenticated user with 1 x T-100.00.

## Steps
1. POST /checkout/preview with city Austin and promoCode 'SAVE10'. => discountAmount 10.00, deliveryFee 5.00, totalAmount 95.00.
2. Repeat with 'FLAT5'. => discountAmount 5.00, totalAmount 100.00.
3. Repeat with 'SAVE20MIN'. => discountAmount 20.00, totalAmount 85.00.
4. Repeat with ' save10 '. => discountAmount 10.00, totalAmount 95.00.

## Notes
Known-gap requirement (DRIFT-003, DRIFT-013).
