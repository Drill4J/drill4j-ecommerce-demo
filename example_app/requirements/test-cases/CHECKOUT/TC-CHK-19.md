---
id: TC-CHK-19
title: FLAT5 discount is capped at the subtotal
reqs: ["REQ-CHK-07"]
priority: low
type: boundary
layer: api
mode: api
effort: M
risk: high
grade: The FLAT5 cap is a money rule with a known gap, to be checked through checkout preview (no impact data; a minimum-order rule may block the low-subtotal boundaries, and no existing test name covers the cap).
---

## Preconditions
Promo calculation unit with FLAT5 configured.

## Steps
1. Calculate the FLAT5 discount for subtotal 3.00. => Discount is 3.00.
2. Calculate it for subtotal 5.00. => Discount is 5.00.
3. Calculate it for subtotal 5.01. => Discount is 5.00.

## Notes
Known-gap requirement. Not observable end to end because of the minimum order.
