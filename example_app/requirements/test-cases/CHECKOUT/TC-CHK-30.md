---
id: TC-CHK-30
title: Saved addressId is used and takes precedence over inline fields
reqs: ["REQ-CHK-12"]
priority: high
type: functional
layer: api
mode: api
effort: M
risk: high
automation: ["java:OrderControllerWebMvcTest#placeOrderWithSavedAddressIdShouldResolveShippingAndPlace","java:OrderFlowIntegrationTest#shouldCreateListAndPlaceOrderUsingSavedAddress"]
grade: Existing tests cover placement with a saved address, but their names do not show precedence over inline fields (no impact data).
---

## Preconditions
Authenticated user with saved address A2 (Dallas, 200 Main St) and 1 x T-40.00.

## Steps
1. POST /checkout/preview with only addressId of A2. => 200 with A2's shipping data and deliveryFee 6.50.
2. POST /checkout/preview with addressId of A2 and inline Austin shippingInfo. => 200 with A2's data and deliveryFee 6.50.
3. POST /orders with both values. => 201 and the stored shipping address is A2.
