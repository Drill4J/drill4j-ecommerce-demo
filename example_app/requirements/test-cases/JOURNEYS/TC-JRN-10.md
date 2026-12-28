---
id: TC-JRN-10
title: Journey 10: Indecisive shopper edits the basket up to the stock limit and then orders
reqs: ["REQ-BSK-03","REQ-BSK-04","REQ-BSK-06","REQ-BSK-08","REQ-BSK-09","REQ-PRD-02","REQ-CHK-06","REQ-CHK-11"]
priority: high
type: integration
layer: manual
mode: manual-exploratory
effort: L
risk: medium
grade: Offline edits and stock-limit feedback depend on timing and visible messaging (no impact data; known gaps REQ-BSK-06/08, REQ-PRD-02 and REQ-CHK-11).
---

## Preconditions
Unused email explorer+j10-<ts>@example.com. Browser developer tools available to switch the network offline.

## Steps
1. Register the user and add 9 units of the first product from its details page. => The basket holds 9 units with the correct line total.
2. Add 2 more units from the details page. => A visible message explains the stock limit and the basket never exceeds 10.
3. Add 1 unit of the second product, then try to set its quantity to 11. => The quantity stays at 10 or lower with a visible explanation.
4. Switch the network offline and change a quantity. => A visible error appears and the screen does not present the change as saved.
5. Restore the network and reload the basket. => The quantities match the last successful change.
6. Remove the second product. => Only the first product remains and the total is recalculated.
7. Remove the first product. => An empty basket state is shown and checkout cannot be started.
8. Add 2 units of the first product, check out to 'Fin Edit', '+1 555 0110', '5 Change Court', 'Springfield', '12345' and compare the review with the basket. => The review lists exactly 2 units with matching prices and no removed items.
9. Place the order. => A confirmation is shown and the basket is empty.

## Notes
Stock limit and error visibility are known gaps. Try 0, negative and non-numeric quantities, and rapid repeated clicks on the quantity controls.
