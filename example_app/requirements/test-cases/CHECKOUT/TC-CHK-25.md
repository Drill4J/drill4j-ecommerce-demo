---
id: TC-CHK-25
title: Minimum order boundary at 25.00 for preview and place
reqs: ["REQ-CHK-10"]
priority: critical
type: boundary
layer: api
mode: api
effort: M
risk: high
automation: ["java:OrderFlowIntegrationTest#previewBelowMinimumShouldReturnBadRequest","java:OrderFlowIntegrationTest#placeAboveMinimumShouldSucceed","java:OrderServiceTest#previewOrderShouldRejectWhenTotalBelowMinimum","java:OrderServiceTest#placeOrderShouldAllowWhenTotalAtOrAboveMinimum"]
grade: Existing tests cover minimum-order rejection and acceptance, but their names do not show rejection on POST /orders or an unchanged basket (no impact data).
---

## Preconditions
Authenticated user; city Austin (fee 5.00).

## Steps
1. With 1 x T-19.99, POST /checkout/preview. => 400 'Order total is below the minimum of 25.00'.
2. With the same basket, POST /orders. => 400 with the same message; no order is created and the basket is unchanged.
3. Replace the basket with 1 x T-20.00 and preview. => 200 with totalAmount 25.00.
4. POST /orders. => 201 and the order total is 25.00.
