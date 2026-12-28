---
id: TC-HOME-06
title: Home page renders exactly the minimum of 4 featured products
reqs: ["REQ-HOME-02"]
priority: low
type: boundary
layer: e2e
mode: playwright
effort: S
risk: low
grade: Stubbing the featured response with 4 products gives a short, deterministic UI boundary test (no impact data).
---

## Preconditions
The browser request to `/products/featured` is intercepted and answered with the first 4 items of the real response.

## Steps
1. Open http://localhost/ => The intercepted request is answered with HTTP 200 and 4 products.
2. Count the featured product cards. => Exactly 4 cards are shown.
3. Compare the card names with the 4 stubbed items. => All 4 names match, with no extra or missing cards.
