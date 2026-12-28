---
id: TC-JRN-07
title: Journey 7: Visitor browses with search, category filter and pagination, then buys what they found
reqs: ["REQ-CAT-01","REQ-CAT-02","REQ-CAT-03","REQ-CAT-04","REQ-CAT-05","REQ-CAT-06","REQ-PRD-02","REQ-BSK-02","REQ-HOME-02"]
priority: high
type: functional
layer: manual
mode: manual-exploratory
effort: L
risk: medium
grade: Combining search, category filter and pagination is where unexpected state bugs are likely (no impact data; known gaps REQ-CAT-02/04/05 and REQ-PRD-02), and existing tests cover only isolated steps.
---

## Preconditions
Seeded catalog from products.json, with its documented product count and categories at hand. Unused email explorer+j07-<ts>@example.com.

## Steps
1. Register the user, open the home page and open one featured product. => Its details match the featured card's name and price.
2. Open the product list. => Page 1 shows 8 cards and the pagination control matches the documented product count.
3. Go to the last page. => It shows the remaining products, none repeated from page 1, and no further page can be selected.
4. Choose the first specific category in the filter. => The list starts at page 1, shows only that category and pagination reflects the filtered count.
5. Search for the full name of one product in that category. => That product is shown and every result matches both the search and the category.
6. Replace the search text with 'zzzz-no-such-item'. => A clear no-results message is shown with no leftover pages.
7. Clear the search and reset the category. => The full list with 8 cards on page 1 returns.
8. Add the first product to the basket directly from its card. => The add is acknowledged and the basket holds 1 unit.
9. Open the second product, set quantity 2 and add it to the basket. => The basket holds 1 of the first product and 2 of the second, with correct totals.

## Notes
Watch for flicker or out-of-order results while typing, special characters and mixed case in search, filters lost after using Back, image loading and card alignment on the last page.
