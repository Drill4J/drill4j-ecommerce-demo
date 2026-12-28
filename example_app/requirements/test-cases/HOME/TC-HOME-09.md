---
id: TC-HOME-09
title: Header basket counter reflects an added product across pages
reqs: ["REQ-HOME-03","REQ-HOME-02"]
priority: medium
type: integration
layer: e2e
mode: playwright
effort: M
risk: medium
grade: The cross-page counter needs the browser, but the case must add a sign-in precondition because E2E-005 indicates that signed-out add-to-basket redirects to sign-in (no impact data).
---

## Preconditions
Signed out, fresh browser context with an empty basket. Seed data loaded.

## Steps
1. Open http://localhost/ => The header shows Basket (0).
2. Click "Add to basket" once on the in-stock featured card with the lowest id. => The header shows Basket (1).
3. Click "Products" in the header. => The URL path is `/products` and the header still shows Basket (1).
4. Click "Basket (1)" in the header. => The URL path is `/basket` and the added product is listed with quantity 1.
