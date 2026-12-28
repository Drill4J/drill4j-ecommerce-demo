# Area ORDER (confirmation, history, cancel, reorder)

### REQ-ORD-01 Order confirmation
- **Statement:** After placing an order the system shall show a confirmation.
- **Acceptance:**
  - Shows "Order confirmed", Order ID, Status `PLACED_COD`, Payment method, Total, the items and shipping summary, and a message that the order is paid on delivery (cash).
  - "Continue shopping" goes to `/products`; the route requires sign-in.
  - When viewing an older or cancelled order the heading is neutral (status shown), not "Order confirmed".
  - A user cannot load another user's order (error shown).
- **Source:** FR-6, user-flow 4, E2E-015
- **Layers:** e2e
- **Status:** known-gap
- **Drift:** DRIFT-008

### REQ-ORD-02 Order read APIs
- **Statement:** The backend shall let users read only their own orders.
- **Acceptance:**
  - `GET /orders` lists the caller's orders, oldest first, including cancelled ones; no pagination.
  - `GET /orders/{id}` returns the caller's order; another user's or unknown id returns 404.
- **Source:** FR-8, FR-7.5
- **Layers:** unit, api
- **Status:** implemented
- **Drift:** DRIFT-037

### REQ-ORD-03 Cancel order
- **Statement:** The user shall be able to cancel a placed order within 24 hours.
- **Acceptance:**
  - A `PLACED_COD` order cancelled within 24 hours of placement becomes `CANCELLED`; Account shows "Order X cancelled.".
  - A second cancel returns 400 "cannot be cancelled"; after 24 h returns 400 "Cancellation window has expired"; another user's order returns 404.
  - A failed cancel shows a message next to the action and keeps the orders list visible.
- **Source:** user-flow 10, C7
- **Layers:** unit, api, e2e
- **Status:** known-gap
- **Drift:** DRIFT-003, DRIFT-014

### REQ-ORD-04 Reorder
- **Statement:** The user shall be able to add the lines of a past order to the basket.
- **Acceptance:**
  - Available for any order, including cancelled ones; the result message is shown on Account.
  - In-stock lines are merged into the basket; out-of-stock lines are skipped and listed in `skippedProductIds`.
  - If all lines are unavailable: 400 "No items available to reorder", basket unchanged.
  - The operation is atomic: when any line fails, the basket is left unchanged.
  - Unknown or foreign order returns 404.
- **Source:** user-flow 11, C8
- **Layers:** unit, api, e2e
- **Status:** known-gap
- **Drift:** DRIFT-002, DRIFT-024
