---
id: TC-CAT-01
title: Product list shows 8 complete cards on page 1
reqs: ["REQ-CAT-01"]
priority: critical
type: functional
layer: e2e
mode: playwright
effort: M
risk: medium
automation: ["e2e:products-and-basket.spec.ts#E2E-004 Product list shows cards and opens details"]
grade: E2E-004 covers showing cards and opening details, though its name does not confirm the count of 8, card completeness or image loading; no impact data for this or any other case.
---

## Preconditions
Seed catalog with 39 products is loaded; user is signed out.

## Steps
1. Open http://localhost. => Exactly 8 product cards are displayed.
2. Inspect each of the 8 cards. => Each card shows an image, a name, a category, a price, a 'Details' link and an 'Add to basket' button.
3. Check that each card image has loaded. => Every image has a natural width greater than 0.
4. Locate the card 'Wireless Mouse'. => It is the first card and shows price 24.99.
5. Click 'Details' on the 'Wireless Mouse' card. => The details page for p-1001 opens and shows 'Wireless Mouse'.
