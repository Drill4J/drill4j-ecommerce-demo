---
id: TC-ORD-19
title: A cancelled order can be reordered
reqs: ["REQ-ORD-04"]
priority: high
type: functional
layer: e2e
mode: playwright
effort: M
risk: medium
grade: Reorder availability on a cancelled order is a user-visible Account flow under the REQ-ORD-04 known gap (no impact data).
---

## Preconditions
buyer-a is signed in with an empty basket. Order A1 (2 x P1) is CANCELLED and P1 is in stock.

## Steps
1. Open Account and locate A1. => A1 shows 'CANCELLED' and has a reorder action.
2. Click reorder for A1. => A success result message is shown on Account.
3. Open the basket. => It holds exactly 2 x P1.
4. Return to Account. => A1 is still 'CANCELLED'.

## Notes
Known-gap requirement (DRIFT-002, DRIFT-024). It may fail until the gaps are closed.
