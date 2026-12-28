---
id: TC-BSK-14
title: Remove in the UI updates totals and shows the empty state after the last line
reqs: ["REQ-BSK-04"]
priority: high
type: functional
layer: e2e
mode: playwright
effort: M
risk: medium
automation: ["e2e:products-and-basket.spec.ts#E2E-008 Basket update/remove updates UI"]
grade: Line removal and the resulting empty state are UI behaviour covered at least partly by E2E-008; no impact data.
---

## Preconditions
User bsk04.ui.<timestamp>@example.com is signed in on /basket with P1 quantity 2 and P2 quantity 1.

## Steps
1. Click 'Remove' on the P1 line => The P1 line disappears and P2 remains.
2. Read the totals and header => 'Items: 1', Subtotal equal to the P2 price and 'Basket (1)' are shown.
3. Click 'Remove' on the P2 line => 'Your basket is empty.' and a link to products are shown.
4. Reload the page => The basket is still empty.
