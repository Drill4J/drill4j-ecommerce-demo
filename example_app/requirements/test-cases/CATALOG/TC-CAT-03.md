---
id: TC-CAT-03
title: Page through the seed catalog from first to last page
reqs: ["REQ-CAT-02"]
priority: critical
type: functional
layer: e2e
mode: playwright
effort: M
risk: medium
automation: ["java:ProductServiceTest#listProductsShouldReturnSecondPage"]
grade: Page labels and Previous/Next states across five pages are UI behaviour under the REQ-CAT-02 known gap, and the service paging tests do not observe them.
---

## Preconditions
Seed catalog with 39 products is loaded.

## Steps
1. Open http://localhost. => The label reads 'Page 1', Previous is disabled, Next is enabled and 8 cards are shown.
2. Click Next once. => The label reads 'Page 2', Previous is enabled and 8 products not seen on page 1 are shown.
3. Click Next three more times. => The label reads 'Page 5', 7 cards are shown and Next is disabled.
4. Click Previous once. => The label reads 'Page 4', 8 cards are shown and Next is enabled.

## Notes
Known-gap requirement (DRIFT-010): tests the target behaviour and is expected to fail until the gap is closed.
