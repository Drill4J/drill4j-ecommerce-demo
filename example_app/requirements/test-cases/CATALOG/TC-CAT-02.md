---
id: TC-CAT-02
title: Product list shows an error when the load fails
reqs: ["REQ-CAT-01"]
priority: high
type: negative
layer: e2e
mode: playwright
effort: M
risk: medium
grade: The visible error and recovery after a 500 or aborted request can be checked deterministically with route stubs.
---

## Preconditions
The browser test can intercept GET /products.

## Steps
1. Stub GET /products to return HTTP 500, then open http://localhost. => A visible error message is shown and no product cards are rendered.
2. Replace the stub with an aborted network request and reload the page. => A visible error message is shown and no product cards are rendered.
3. Remove the stub and reload the page. => 8 product cards are shown and the error message is gone.
