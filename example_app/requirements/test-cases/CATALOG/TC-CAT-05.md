---
id: TC-CAT-05
title: Pagination controls appear only above one page of products
reqs: ["REQ-CAT-02"]
priority: medium
type: boundary
layer: e2e
mode: playwright
effort: M
risk: medium
grade: Showing pagination controls at 7, 8 and 9 products is a stubbed UI boundary under the REQ-CAT-02 known gap.
---

## Preconditions
GET /products can be stubbed with a chosen number of products and a matching X-Total-Count.

## Steps
1. Stub 7 products and open http://localhost. => 7 cards are shown with no page label, Previous or Next.
2. Stub 8 products and reload. => 8 cards are shown with no page label, Previous or Next.
3. Stub 9 products and reload. => 8 cards are shown with 'Page 1', Previous disabled and Next enabled.
4. Click Next. => 'Page 2' shows 1 card and Next is disabled.

## Notes
Known-gap requirement (DRIFT-010): tests the target behaviour and is expected to fail until the gap is closed.
