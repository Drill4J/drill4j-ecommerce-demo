---
id: TC-PLT-12
title: All validation runs before any order persistence
reqs: ["REQ-PLT-06"]
priority: high
type: negative
layer: unit
mode: unit
effort: S
risk: high
grade: Mocked stores can show that validation failure causes no order save or basket change, which is a known gap (no impact data).
---

## Preconditions
Order service tested with mocked order and basket stores. The basket holds one valid item followed by one item that fails validation.

## Steps
1. Invoke order creation with otherwise valid data. => A validation error is returned.
2. Verify calls to the order store. => No save call was made.
3. Verify calls to the basket store. => No clear or modify call was made.

## Notes
Known gap DRIFT-027: expected to fail until closed.
