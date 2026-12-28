---
id: TC-CHK-27
title: Successful placement returns 201, stores pricing and clears the basket
reqs: ["REQ-CHK-11","REQ-CHK-04"]
priority: critical
type: functional
layer: api
mode: api
effort: M
risk: high
automation: ["java:OrderControllerWebMvcTest#placeOrderShouldReturnCreatedOrderPayload","java:OrderFlowIntegrationTest#shouldAddItemAndPlaceCodOrder","java:OrderFlowIntegrationTest#previewAndPlaceWithPromoCodeShouldReduceTotal","java:BasketServiceTest#clearShouldRemoveAllItems","java:OrderServiceTest#placeOrderShouldSucceedWhenAllLinesInStock"]
grade: Existing tests cover COD placement and promo totals, but their names do not show the 2-second limit or absence of authorization text in the REQ-CHK-11 known gap (no impact data).
---

## Preconditions
Authenticated new user with 1 x T-100.00; city Austin.

## Steps
1. POST /orders with the default shipping data and SAVE10, measuring response time. => 201 in under 2 s with a UUID orderId, status PLACED_COD and payment CASH_ON_DELIVERY.
2. GET the order by orderId. => promo code SAVE10, discountAmount 10.00, deliveryFee 5.00, totalAmount 95.00.
3. GET the basket. => It is empty.
4. Inspect the response body. => It has no payment authorization text.

## Notes
Known-gap requirement (DRIFT-006, DRIFT-015).
