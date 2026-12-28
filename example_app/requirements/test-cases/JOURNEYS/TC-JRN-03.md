---
id: TC-JRN-03
title: Journey 3: Returning customer saves addresses and reuses one at checkout
reqs: ["REQ-ACC-01","REQ-ACC-02","REQ-CHK-03","REQ-CHK-12","REQ-CHK-06","REQ-CHK-08"]
priority: high
type: integration
layer: manual
mode: playwright
effort: L
risk: high
automation: ["e2e:checkout-account-and-protection.spec.ts#C6 Save address on Account and place order with saved address"]
grade: C6 covers saving and using an address, but by its name not switching between two addresses, fee recalculation, deletion or order immutability (no impact data; known gap REQ-ACC-01).
---

## Preconditions
Unused email explorer+j03-<ts>@example.com.

## Steps
1. Register the user and open the account page. => The account page is shown with an empty saved address list.
2. Save the address 'Casey Home', '+1 555 0103', '7 Oak Road', 'Springfield', '12345'. => The address appears in the list with all entered values.
3. Save the address 'Casey Office', '+1 555 0104', '90 Market Street', 'Riverton', '54321'. => Both addresses are listed separately.
4. Add 3 units of the first product to the basket and start checkout. => The shipping step offers both saved addresses.
5. Select the office address, choose Cash on Delivery and continue to review. => The review shows every office address field and the delivery fee for Riverton.
6. Go back, select the home address and continue to review again. => The review shows the home address, and the fee and total are recalculated for Springfield.
7. Place the order, then delete the home address on the account page. => The address is removed from the list and only the office address remains.
8. Open the placed order in order history. => The order is still shown with its original lines and total.
9. Add 3 units of the first product again and start checkout. => Only the office address is offered.

## Notes
Watch for fields left over from a previously selected address, mixing of saved and typed values, deletion without feedback and long values breaking the layout.
