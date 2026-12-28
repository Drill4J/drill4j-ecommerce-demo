---
id: TC-HOME-04
title: Home page lists the featured products returned by the endpoint
reqs: ["REQ-HOME-02"]
priority: critical
type: integration
layer: e2e
mode: playwright
effort: M
risk: medium
automation: ["e2e:home-navigation.spec.ts#C13 Home featured section loads from featured API","e2e:home-navigation.spec.ts#E2E-001 Home renders, featured products, navigation, and basket redirects when signed out"]
grade: UI-to-API wiring needs the browser and C13 targets it directly, although its name does not confirm exact name-set matching (no impact data).
---

## Preconditions
Seed data loaded. Signed out. Network traffic is being captured.

## Steps
1. Open http://localhost/ => The browser sends a GET request to `/products/featured` that returns HTTP 200.
2. Count the featured product cards once loading finishes. => At least 4 cards are shown; with seed data there are 8.
3. Compare the card names with the names in the captured response. => The two sets of names are identical, including the out-of-stock product.
