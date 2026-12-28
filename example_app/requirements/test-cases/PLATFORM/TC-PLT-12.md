---
id: TC-PLT-12
title: All validation runs before any order persistence
reqs: ["REQ-PLT-06"]
priority: high
type: negative
layer: api
mode: api
effort: M
risk: high
grade: An order-creation integration test with observable order and basket stores can confirm that a validation failure saves no order and leaves the basket unchanged; REQ-PLT-06 is a known gap and no impact data is available.
---

## Preconditions
Order service tested with mocked order and basket stores. The basket holds one valid item followed by one item that fails validation.

## Steps
1. Invoke order creation with otherwise valid data. => A validation error is returned.
2. Verify calls to the order store. => No save call was made.
3. Verify calls to the basket store. => No clear or modify call was made.

## Notes
Known gap DRIFT-027: expected to fail until closed.
