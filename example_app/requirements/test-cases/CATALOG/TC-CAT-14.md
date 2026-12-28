---
id: TC-CAT-14
title: Category selection resets the page and paginates within the filter
reqs: ["REQ-CAT-04","REQ-CAT-02"]
priority: high
type: integration
layer: e2e
mode: playwright
effort: M
risk: medium
grade: Page reset and in-filter pagination are UI state affected by the REQ-CAT-04 and REQ-CAT-02 known gaps.
---

## Preconditions
GET /products is stubbed with 24 products, 12 of them in category 'Audio'.

## Steps
1. Open http://localhost and click Next. => The label reads 'Page 2'.
2. Click the 'Audio' button. => The label reads 'Page 1' and 8 Audio cards are shown.
3. Click Next. => 'Page 2' shows the other 4 Audio cards, 'Audio' stays pressed and Next is disabled.

## Notes
Known-gap requirements (DRIFT-010, DRIFT-011): tests the target behaviour and is expected to fail until the gaps are closed.
