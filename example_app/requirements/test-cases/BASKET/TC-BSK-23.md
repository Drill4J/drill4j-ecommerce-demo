---
id: TC-BSK-23
title: A failed add to basket shows a message next to the action
reqs: ["REQ-BSK-08"]
priority: high
type: negative
layer: e2e
mode: playwright
effort: L
risk: medium
grade: Known gap: add-to-basket error messages can be tested deterministically with request interception after filling the basket to the limit; no impact data.
---

## Preconditions
User bsk08.add.<timestamp>@example.com is signed in. P1 quantity 10 is in the basket. The test can intercept network requests.

## Steps
1. Click the add-to-basket button for P1 => A stock limit message appears next to the button and the header stays 'Basket (10)'.
2. Force POST /basket/items to fail as a network error and click add for P2 => An error message appears next to the P2 button and no success is indicated.
3. Force the POST to return 400 and click add for P2 => An error message appears next to the P2 button.
4. Force the POST to return 500 and click add for P2 => An error message appears next to the P2 button and the header stays 'Basket (10)'.

## Notes
Known gap (DRIFT-005). Expected to fail until the gap is closed.
