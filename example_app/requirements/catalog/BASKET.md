# Area BASKET

### REQ-BSK-01 Basket access
- **Statement:** Basket functionality shall be available only to signed-in users.
- **Acceptance:**
  - Signed-out visit to `/basket` redirects to `/signin` and returns to `/basket` after sign-in.
  - All `/basket` API endpoints return 401 without a valid Bearer token.
- **Source:** FR-7.5, E2E-016
- **Layers:** api, e2e
- **Status:** implemented
- **Drift:** DRIFT-037

### REQ-BSK-02 Basket content and totals
- **Statement:** The basket shall list its items with totals.
- **Acceptance:**
  - Each line shows name, unit price, quantity and line total; `lineTotal = unitPrice * quantity`.
  - The page shows "Items: N" (sum of quantities) and "Subtotal" (sum of line totals); the header shows "Basket (N)".
  - An empty basket shows "Your basket is empty." and a link to products; a new user's API basket is `items=[]`, `totalItems=0`, `subtotal=0`.
- **Source:** FR-4, user-flow 2
- **Layers:** unit, api, e2e
- **Status:** implemented
- **Drift:** DRIFT-036

### REQ-BSK-03 Change quantity
- **Statement:** The user shall be able to change the quantity of a basket line.
- **Acceptance:**
  - Quantity is set through a numeric field (>= 1); totals update after each change.
  - API `PATCH /basket/items/{productId}` sets an absolute quantity and returns 200 with the basket; quantity < 1 returns 400; an absent item returns 404.
- **Source:** FR-4, E2E-008
- **Layers:** unit, api, e2e
- **Status:** implemented
- **Drift:** DRIFT-029

### REQ-BSK-04 Remove item
- **Statement:** The user shall be able to remove a line from the basket.
- **Acceptance:**
  - "Remove" deletes the line and updates totals; the last removal shows the empty message.
  - API `DELETE /basket/items/{productId}` returns 204; an absent item returns 404.
- **Source:** FR-4
- **Layers:** unit, api, e2e
- **Status:** implemented
- **Drift:** -

### REQ-BSK-05 Add item (API)
- **Statement:** The backend shall add products to the user's basket.
- **Acceptance:**
  - `POST /basket/items` returns 201 with the updated basket.
  - Adding the same product again merges the quantity.
  - `quantity < 1` or blank `productId` returns 400 `Validation failed for: <field>`; an unknown product returns 404; an out-of-stock product returns 400 `Product is out of stock: <id>`.
- **Source:** FR-4, FR-8, user-flow 6
- **Layers:** unit, api
- **Status:** implemented
- **Drift:** DRIFT-037

### REQ-BSK-06 Stock limit
- **Statement:** The system shall never hold or place a quantity above the available stock (10 per product).
- **Acceptance:**
  - A quantity above 10 is rejected with 400 "exceeds available stock (10)" on add, on merged add (repeated POST) and on update (PATCH).
  - Place order and checkout preview re-validate quantity against stock; a failure leaves the basket intact and creates no order.
- **Source:** user-flow 6, C2
- **Layers:** unit, api, e2e
- **Status:** known-gap
- **Drift:** DRIFT-006

### REQ-BSK-07 Basket is per user
- **Statement:** Each user shall see only their own basket, also in the UI across sign-in and sign-out.
- **Acceptance:**
  - User B never sees user A's items (API and UI).
  - The UI reloads the basket after sign-in and clears it on sign-out without a page reload.
- **Source:** FR-7.5, E2E-015
- **Layers:** api, e2e
- **Status:** known-gap
- **Drift:** DRIFT-004

### REQ-BSK-08 Basket errors are visible
- **Statement:** Failures of basket actions shall be shown to the user.
- **Acceptance:**
  - Add, update and remove failures (stock limit, network, 4xx/5xx) show a message next to the action; state is not silently reverted.
- **Source:** user-flow 6, NFR-4
- **Layers:** e2e
- **Status:** known-gap
- **Drift:** DRIFT-005

### REQ-BSK-09 Start checkout
- **Statement:** The user shall be able to start checkout from a non-empty basket.
- **Acceptance:**
  - "Proceed to checkout" opens `/checkout`.
- **Source:** FR-5
- **Layers:** e2e
- **Status:** implemented
- **Drift:** -
