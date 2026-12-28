---
id: TC-CHK-21
title: Delivery fee by city with case and whitespace insensitivity
reqs: ["REQ-CHK-08","REQ-CHK-09"]
priority: high
type: functional
layer: api
mode: api
effort: M
risk: high
automation: ["java:OrderFlowIntegrationTest#previewCheckoutShouldIncludeDeliveryFeeForKnownCity","java:OrderControllerWebMvcTest#previewCheckoutShouldReturnDeliveryFeeForKnownCity","java:OrderServiceTest#previewOrderShouldApplyKnownCityDeliveryFee"]
grade: Existing tests cover a known-city fee, but their names do not show the full city table or case and whitespace handling (no impact data).
---

## Preconditions
Authenticated user with 1 x T-40.00.

## Steps
1. POST /checkout/preview with city 'Austin'. => deliveryFee 5.00, totalAmount 45.00.
2. POST with city 'Dallas'. => deliveryFee 6.50, totalAmount 46.50.
3. POST with city 'Houston'. => deliveryFee 7.00, totalAmount 47.00.
4. POST with city 'Boston'. => deliveryFee 8.00, totalAmount 48.00.
5. POST with city '  aUsTiN  ', then '  DALLAS ', then 'houston'. => Fees are 5.00, 6.50 and 7.00 respectively.
