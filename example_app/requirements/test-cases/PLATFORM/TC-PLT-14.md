---
id: TC-PLT-14
title: Key business events are logged as structured JSON
reqs: ["REQ-PLT-07"]
priority: medium
type: integration
layer: api
mode: api
effort: M
risk: medium
grade: API actions with log capture can assert the known-gap structured events and their user and order ids (no impact data).
---

## Preconditions
Backend log output is captured. User plt07-<ts>@example.test has a token and valid checkout data.

## Steps
1. POST /api/v1/basket/items with 1 unit of product 1. => A log line parses as JSON with event=basket.updated and this user's userId.
2. POST /api/v1/orders with valid checkout data. => A JSON line has event=checkout.attempted and this user's userId.
3. Inspect the logs for the successful order. => A JSON line has event=order.placed, the userId, and an orderId equal to the id in the response.

## Notes
Known gap DRIFT-021: expected to fail until closed.
