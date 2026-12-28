---
id: TC-BSK-06
title: Basket page and header show line details and totals
reqs: ["REQ-BSK-02"]
priority: high
type: ui
layer: e2e
mode: playwright
effort: M
risk: high
automation: ["e2e:products-and-basket.spec.ts#E2E-006 Add to basket from list as signed-in user; basket shows item and totals"]
grade: Displayed line details and money totals are UI behaviour, partly covered by E2E-006 for a single item; no impact data.
---

## Preconditions
New user bsk02.ui.<timestamp>@example.com. P1 quantity 2 and P2 quantity 3 are added through the API. The user is signed in to the UI.

## Steps
1. Open /basket => Exactly two lines are shown, for P1 and P2.
2. Read the P1 line => It shows the P1 name, its unit price, quantity 2 and line total equal to P1 price * 2.
3. Read the P2 line => It shows the P2 name, its unit price, quantity 3 and line total equal to P2 price * 3.
4. Read the summary => It shows 'Items: 5', and Subtotal equals P1 price * 2 + P2 price * 3.
5. Read the header => It shows 'Basket (5)'.
