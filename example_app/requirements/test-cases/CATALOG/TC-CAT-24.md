---
id: TC-CAT-24
title: Unknown product id returns 404 and a UI error
reqs: ["REQ-PRD-01"]
priority: high
type: negative
layer: e2e
mode: playwright
effort: S
risk: medium
automation: ["java:ProductServiceTest#getProductByIdShouldThrowNotFoundExceptionWhenProductDoesNotExist"]
grade: The service and exception-handler tests cover only parts of the 404 mapping, not the UI error or the absence of the Add control.
---

## Preconditions
No product with id p-9999 exists.

## Steps
1. Send GET {API}/products/p-9999. => 404 with message 'Product not found: p-9999'.
2. Open http://localhost/products/p-9999. => A visible error message is shown and no product details or Add control are rendered.
3. Click 'Back to products'. => The product list is shown.
