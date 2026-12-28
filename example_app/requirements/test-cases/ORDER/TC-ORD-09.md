---
id: TC-ORD-09
title: GET /orders/{id} returns own order and 404 for foreign or unknown ids
reqs: ["REQ-ORD-02"]
priority: critical
type: security
layer: api
mode: api
effort: S
risk: high
automation: ["java:OrderControllerWebMvcTest#getOrderShouldReturnOrderPayload","java:OrderServiceTest#getOrderShouldThrowWhenOrderDoesNotExist"]
grade: The listed test covers only the successful order payload, so the foreign and unknown id 404 isolation checks are not evidently automated (no impact data).
---

## Preconditions
buyer-a has order A1 with 2 x P1. buyer-b exists.

## Steps
1. Send GET /orders/A1 with buyer-a's token. => 200 with id A1 and one line of 2 x P1.
2. Send GET /orders/A1 with buyer-b's token. => 404 with no order data in the body.
3. Send GET /orders/99999999 with buyer-a's token. => 404.
