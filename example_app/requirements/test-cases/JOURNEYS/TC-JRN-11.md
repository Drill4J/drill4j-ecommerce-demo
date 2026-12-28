---
id: TC-JRN-11
title: Journey 11: Clumsy first-time customer recovers from mistakes and still completes an order
reqs: ["REQ-AUT-02","REQ-AUT-06","REQ-CHK-02","REQ-CHK-01","REQ-CHK-05","REQ-PLT-11","REQ-CHK-11"]
priority: medium
type: ui
layer: manual
mode: manual-exploratory
effort: L
risk: high
grade: Error recovery, reload during review and double-clicking Place order are timing and usability risks that could create duplicate orders (no impact data; known gaps REQ-CHK-01/02/11 and REQ-PLT-11).
---

## Preconditions
Unused email explorer+j11-<ts>@example.com.

## Steps
1. Submit the sign-up form empty. => Validation messages appear next to the form and no account is created.
2. Register the user with password 'Passw0rd!23', sign out and try to register the same email again. => A visible message says the registration was refused.
3. Sign in with password 'Wrong-pass1'. => A visible error appears and the user stays signed out.
4. Sign in with the correct password, add 3 units of the first product and start checkout. => The shipping step is shown.
5. Continue with all shipping fields empty. => Each required field is flagged and step 2 is not reached.
6. Fill name 'Gale Oops', phone '+1 555 0111', address '2 Retry Road' and postal code '12345', leave city empty and continue. => Only the city is flagged and the other values are kept.
7. Enter city 'Springfield', continue, select Cash on Delivery and continue to review. => The review shows the entered values.
8. Reload the page on the review step. => No order is created and the basket is unchanged, with the app showing a usable checkout or basket page.
9. Complete checkout again and click Place order twice quickly. => Exactly one order appears in history and the basket is empty.

## Notes
Watch for technical error text, lost input after errors, whitespace-only values being accepted, very long input and keyboard-only form completion.
