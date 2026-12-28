---
id: TC-JRN-05
title: Journey 5: Customer reviews order history, cancels an order and reorders it
reqs: ["REQ-ORD-01","REQ-ORD-02","REQ-ORD-03","REQ-ORD-04","REQ-BSK-02","REQ-CHK-09","REQ-BSK-06"]
priority: high
type: integration
layer: manual
mode: playwright
effort: L
risk: high
automation: ["e2e:checkout-account-and-protection.spec.ts#C7 Place COD order then cancel from Account","e2e:checkout-account-and-protection.spec.ts#C8 Reorder in-stock order updates basket"]
grade: C7 and C8 cover cancel and reorder separately, but by their names not reordering a cancelled order or the 10-unit cap (no impact data; known gaps REQ-ORD-01/03/04 and REQ-BSK-06).
---

## Preconditions
Unused email explorer+j05-<ts>@example.com.

## Steps
1. Register the user, add 2 units of the first product and 1 unit of the second to the basket, and note the line prices. => The basket shows two lines with correct totals.
2. Check out to 'Eli Order', '+1 555 0106', '8 Past Avenue', 'Springfield', '12345' and place the order. => A confirmation is shown.
3. Open order history and open the new order. => Lines, quantities, address and total match the review and the status shows it as placed.
4. Cancel the order. => The status changes to cancelled and cancel is no longer available.
5. Reload the page. => The order is still listed as cancelled.
6. Reorder the cancelled order. => The basket holds 2 units of the first product and 1 of the second.
7. Reorder the same order repeatedly until the first product would exceed 10 units. => The quantity never exceeds 10 and a visible message explains the limit.
8. Reduce the basket to 2 units of the first product and 1 of the second and place the order. => A second order appears in history and the first stays cancelled.

## Notes
Cancel, reorder and the stock limit are known gaps. The 24-hour expiry is not exercised here. Watch for confirmation before cancelling, order sorting, date and time zone display and repeated clicks on Cancel or Reorder.
