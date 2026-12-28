---
id: TC-CHK-22
title: Blank city gets the default delivery fee
reqs: ["REQ-CHK-08"]
priority: low
type: boundary
layer: api
mode: api
effort: S
risk: high
grade: The default delivery fee for blank or null city affects the amount charged and is observable in checkout preview, while existing fee tests cover only a known city (no impact data).
---

## Preconditions
Delivery fee calculation unit; subtotal after discount 40.00.

## Steps
1. Calculate the fee for city ''. => 8.00.
2. Calculate the fee for city '   '. => 8.00.
3. Calculate the fee for a null city. => 8.00.
