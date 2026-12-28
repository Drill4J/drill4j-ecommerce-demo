---
id: TC-JRN-02
title: Journey 2: Bargain shopper meets the minimum order, delivery fee and promo code rules
reqs: ["REQ-CHK-05","REQ-CHK-07","REQ-CHK-08","REQ-CHK-09","REQ-CHK-10","REQ-BSK-03","REQ-PLT-11"]
priority: critical
type: integration
layer: manual
mode: manual-exploratory
effort: L
risk: high
grade: Money rules interacting across city changes, quantity edits, promo codes and a second tab are worth exploring for stale totals (no impact data; known gaps REQ-CHK-07 and REQ-PLT-11), while existing API and unit tests check only individual rules.
---

## Preconditions
Unused email explorer+j02-<ts>@example.com. The valid promo code and its discount rule are at hand.

## Steps
1. Register the user and add 1 unit of the cheapest product in the catalog to the basket. => The basket shows one line with that product and its price.
2. Check out with name 'Bo Saver', phone '+1 555 0102', address '3 Coin Lane', city 'Springfield', postal code '12345', choose Cash on Delivery and continue to review. => The review shows subtotal, delivery fee and total, where total equals subtotal plus delivery fee.
3. If the total is below 25.00, click Place order. => The order is rejected with a visible message about the 25.00 minimum, and the basket keeps its line.
4. Go back to shipping, change the city to a different city and continue to review. => The delivery fee matches the documented rule for that city and the total is recalculated to match.
5. Open the basket and raise the quantity until the subtotal is comfortably above 25.00. => The line total and basket total equal unit price times quantity.
6. Return to the review step and apply the code NOTACODE123. => A visible error says the code is not valid, and discount and total do not change.
7. Apply the valid promo code. => A discount matching the code's rule appears and total equals subtotal minus discount plus delivery fee.
8. Open order history in a second tab before placing the order. => No order exists yet, so previewing and applying codes created nothing.
9. Return to the review and click Place order. => The order is confirmed and order history shows the same total as the review, including the discount.

## Notes
If no basket can fall below 25.00, record the minimum-order check as not testable rather than passed. Where a discount can push a total from above 25.00 to below it, try that and expect rejection. Watch for rounding errors, inconsistent currency formatting, a discount lingering after the quantity changes and lowercase or padded codes.
