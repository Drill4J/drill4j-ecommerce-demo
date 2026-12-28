# Area CHECKOUT (shipping, payment, promo, fee, minimum, place order)

### REQ-CHK-01 Checkout steps
- **Statement:** Checkout shall run as three steps: 1 Shipping information, 2 Payment method, 3 Order review with the Place order action.
- **Acceptance:**
  - Step 1 is labelled "Step 1 of 3"; "Back" keeps entered data.
  - A direct visit to `/checkout` with an empty basket shows "Your basket is empty. Add products before checkout." only after the basket has loaded.
- **Source:** FR-5
- **Layers:** e2e
- **Status:** known-gap
- **Drift:** DRIFT-007, DRIFT-016

### REQ-CHK-02 Shipping information
- **Statement:** The user shall provide full name, phone number, address line, city and postal code; all are required.
- **Acceptance:**
  - Whitespace-only values are rejected on the client and the server.
  - API returns 400 naming each blank field; format and length are not validated (non-blank only).
  - Server error text is shown in the form.
- **Source:** FR-5.1, E2E-010, NFR-4
- **Layers:** api, e2e
- **Status:** known-gap
- **Drift:** DRIFT-009, DRIFT-037

### REQ-CHK-03 Saved address at checkout
- **Statement:** The checkout shall let the user reuse a saved address.
- **Acceptance:**
  - A saved-address selector appears only when saved addresses exist, preselecting the default (else the first).
  - Selecting one prefills the five fields; editing a field reverts to "Enter a new address".
  - "Save this address for later" stores the address on Continue.
- **Source:** user-flow 9, C6
- **Layers:** e2e
- **Status:** implemented
- **Drift:** DRIFT-002

### REQ-CHK-04 Payment method
- **Statement:** The only payment option shall be Cash on Delivery.
- **Acceptance:**
  - Step 2 shows only "Cash on Delivery (COD)"; no card fields.
  - API `paymentMethod` is always `CASH_ON_DELIVERY`.
- **Source:** FR-5.2, E2E-011
- **Layers:** api, e2e
- **Status:** implemented
- **Drift:** DRIFT-009

### REQ-CHK-05 Order preview
- **Statement:** "Continue to review" shall request a preview that has no side effects.
- **Acceptance:**
  - `POST /checkout/preview` returns shipping info, items, `totalAmount`, `paymentMethod`, `promoCode`, `discountAmount`, `deliveryFee`.
  - It creates no order and leaves the basket unchanged.
  - An empty basket or a total below the minimum returns 400 and keeps the user on step 2 with the message.
- **Source:** FR-5.3, user-flow 12
- **Layers:** unit, api, e2e
- **Status:** implemented
- **Drift:** DRIFT-006

### REQ-CHK-06 Order review
- **Statement:** The review step shall show everything the order will contain.
- **Acceptance:**
  - Shipping name, address, city, postal code and phone; items with quantities and line totals; discount and delivery fee lines when non-zero; total; payment "Cash on Delivery".
- **Source:** FR-5.3, E2E-012
- **Layers:** e2e
- **Status:** implemented
- **Drift:** DRIFT-036

### REQ-CHK-07 Promo codes
- **Statement:** The user shall be able to apply a promo code on the review step.
- **Acceptance:**
  - `SAVE10` gives 10% off the subtotal; `FLAT5` gives 5.00 off (capped at the subtotal); `SAVE20MIN` gives 20% only when subtotal >= 100.00 (else 400 "requires minimum subtotal"); `EXPIRED10` returns 400 "Promo code has expired"; an unknown code returns 400 "Invalid promo code: X".
  - Codes are case-insensitive and trimmed.
  - The code that was applied (not the current input text) is the one sent on Place order; an invalid code shows an error and does not change the charged total.
- **Source:** user-flow 7, C4
- **Layers:** unit, api, e2e
- **Status:** known-gap
- **Drift:** DRIFT-003, DRIFT-013

### REQ-CHK-08 Delivery fee
- **Statement:** A delivery fee shall be added by destination city.
- **Acceptance:**
  - Austin 5.00, Dallas 6.50, Houston 7.00, any other or blank city 8.00 (city match is case- and whitespace-insensitive).
  - Fee is 0.00 when the subtotal after discount is >= 150.00.
  - The review shows the fee line when the fee is non-zero.
- **Source:** user-flow 8, C5
- **Layers:** unit, api, e2e
- **Status:** implemented
- **Drift:** DRIFT-003

### REQ-CHK-09 Total
- **Statement:** The payable total shall be subtotal minus discount plus delivery fee, and the placed order shall have the same total as the review.
- **Acceptance:**
  - `totalAmount = subtotal - discountAmount + deliveryFee`.
  - Review total equals the confirmation total.
- **Source:** user-flow 3, 7, 8
- **Layers:** unit, api, e2e
- **Status:** implemented
- **Drift:** -

### REQ-CHK-10 Minimum order
- **Statement:** An order whose payable total (after discount, including delivery fee) is below 25.00 shall be rejected.
- **Acceptance:**
  - Total below 25.00 returns 400 "Order total is below the minimum of 25.00" (preview and place); exactly 25.00 passes.
  - A promo that drops the total below the minimum is rejected.
- **Source:** user-flow 12, C9
- **Layers:** unit, api, e2e
- **Status:** implemented
- **Drift:** DRIFT-003

### REQ-CHK-11 Place order
- **Statement:** Confirming checkout shall create the order atomically and clear the basket.
- **Acceptance:**
  - `POST /orders` returns 201 with a UUID `orderId`, `status=PLACED_COD`, payment `CASH_ON_DELIVERY`; promo code, discount and fee are stored.
  - The basket is cleared on success; on any 400 the basket is unchanged and no order exists.
  - Placement completes without artificial delay or simulated payment authorization text.
- **Source:** FR-5.4, NFR-3, user-flow 3
- **Layers:** unit, api, e2e
- **Status:** known-gap
- **Drift:** DRIFT-006, DRIFT-015

### REQ-CHK-12 Address resolution
- **Statement:** Preview and place shall resolve the shipping address from either a saved address or inline fields.
- **Acceptance:**
  - `addressId` wins when both are given; neither returns 400 "Either addressId or shippingInfo is required"; unknown or foreign `addressId` returns 404.
  - An empty basket returns 400 "Basket is empty".
- **Source:** user-flow 9, code-only
- **Layers:** unit, api
- **Status:** implemented
- **Drift:** DRIFT-002
