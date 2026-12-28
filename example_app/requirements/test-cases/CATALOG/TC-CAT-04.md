---
id: TC-CAT-04
title: Next is disabled when the last page is exactly full
reqs: ["REQ-CAT-02"]
priority: high
type: boundary
layer: e2e
mode: playwright
effort: M
risk: medium
grade: The Next button state on an exactly full last page is visible only in the UI (REQ-CAT-02 known gap) and needs a 16-product stub, because the 39-product seed cannot produce it.
---

## Preconditions
GET /products is stubbed with 16 products and X-Total-Count: 16.

## Steps
1. Open http://localhost. => 'Page 1' shows 8 cards and Next is enabled.
2. Click Next. => 'Page 2' shows 8 cards.
3. Inspect the pagination buttons. => Next is disabled and Previous is enabled.

## Notes
Known-gap requirement (DRIFT-010): tests the target behaviour and is expected to fail until the gap is closed.
