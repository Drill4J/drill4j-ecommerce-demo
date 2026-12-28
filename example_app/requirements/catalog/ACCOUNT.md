# Area ACCOUNT (account page, saved addresses, password)

### REQ-ACC-01 Account page
- **Statement:** The web app shall provide an account page for signed-in users.
- **Acceptance:**
  - Shows the signed-in email and the user's orders (id, status, payment method, total); empty list shows "You have no orders yet.".
  - "View" opens the order page; the route requires sign-in.
  - Action errors (cancel, reorder, address, password) are shown without replacing the orders list.
- **Source:** FR-9, E2E-014
- **Layers:** e2e
- **Status:** known-gap
- **Drift:** DRIFT-014

### REQ-ACC-02 Saved addresses
- **Statement:** The user shall be able to save, list and delete shipping addresses.
- **Acceptance:**
  - Create with five non-blank fields returns 201 with `id` and `isDefault`; list returns only the caller's addresses; delete returns 204, unknown or foreign id returns 404.
  - The first address becomes default; creating with `isDefault=true` clears the previous default; deleting the default promotes another remaining address.
  - Editing an address and changing the default after creation are not supported.
  - The Account page shows a "Default" tag.
- **Source:** user-flow 9, C6
- **Layers:** unit, api, e2e
- **Status:** implemented
- **Drift:** DRIFT-025

### REQ-ACC-03 Change password
- **Statement:** The user shall be able to change the account password.
- **Acceptance:**
  - Valid current and policy-compliant new password: 200 `{"status":"ok"}`; the user is signed out and sent to `/signin` with a success message; the old password then fails and the new works.
  - Wrong current password: 400 "Current password is incorrect"; new equals current: 400 "New password must be different..."; weak new password: 400 per policy; no or invalid token: 401.
- **Source:** user-flow 13, C10
- **Layers:** unit, api, e2e
- **Status:** known-gap
- **Drift:** DRIFT-028
