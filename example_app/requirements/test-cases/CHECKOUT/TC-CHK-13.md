---
id: TC-CHK-13
title: Preview returns all fields and has no side effects
reqs: ["REQ-CHK-05","REQ-CHK-09"]
priority: critical
type: functional
layer: api
mode: api
effort: M
risk: high
automation: ["java:OrderControllerWebMvcTest#previewCheckoutShouldMapRequestAndReturnPreviewPayload","java:OrderFlowIntegrationTest#previewAndPlaceWithPromoCodeShouldReduceTotal","java:OrderServiceTest#previewOrderShouldReturnSnapshotWithPreviewIdAndCodPayment"]
grade: Existing tests cover the preview payload and promo reduction in part, but their names do not show that repeatability or lack of side effects is verified (no impact data).
---

## Preconditions
Authenticated new user with 2 x T-20.00.

## Steps
1. POST /checkout/preview with the default shipping data and promoCode 'SAVE10'. => 200 with shipping info, items, totalAmount, paymentMethod, promoCode, discountAmount and deliveryFee.
2. Check the amounts. => discountAmount 4.00, deliveryFee 5.00, totalAmount 41.00.
3. Send the same preview request a second time. => The same amounts are returned.
4. GET the user's orders. => No orders exist.
5. GET the basket. => It still contains 2 x T-20.00.
