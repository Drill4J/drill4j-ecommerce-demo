---
id: TC-CAT-10
title: Searching from a later page resets to page 1
reqs: ["REQ-CAT-03"]
priority: high
type: functional
layer: e2e
mode: playwright
effort: M
risk: medium
grade: Resetting to page 1 on a new search is client-side state visible only in the browser.
---

## Preconditions
Seed catalog is loaded.

## Steps
1. Open http://localhost and click Next twice. => The label reads 'Page 3'.
2. Enter 'Wireless Mouse' in the search field and submit it. => The 'Wireless Mouse' card is shown, so the list is at the first page of results.
3. Clear the search field and submit. => The label reads 'Page 1' and 8 cards are shown.
