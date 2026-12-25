# Area WISHLIST

### REQ-WSH-01 Wishlist access and scope
- **Statement:** The wishlist shall be available only to signed-in users and be private per user.
- **Acceptance:**
  - `/wishlist` redirects to `/signin` when signed out; API returns 401 without a token.
  - A user sees only their own items.
- **Source:** FR-7.5, user-flow 14
- **Layers:** api, e2e
- **Status:** implemented
- **Drift:** DRIFT-037

### REQ-WSH-02 Add to wishlist
- **Statement:** The user shall be able to add a product to the wishlist from the product details page.
- **Acceptance:**
  - Signed-out users are redirected to `/signin`; signed-in users see "Added to wishlist".
  - API `POST /wishlist/items` returns 201; unknown product returns 404.
  - Adding a duplicate is idempotent: 201 and a single entry. Out-of-stock products can be wishlisted.
- **Source:** user-flow 14, C12
- **Layers:** unit, api, e2e
- **Status:** implemented
- **Drift:** DRIFT-026

### REQ-WSH-03 List and remove
- **Statement:** The wishlist page shall list items and allow removal.
- **Acceptance:**
  - Each item shows name link, category, price and stock text; an empty list shows "Your wishlist is empty.".
  - Remove deletes the item; API `DELETE` returns 204, absent item 404.
- **Source:** user-flow 14
- **Layers:** api, e2e
- **Status:** implemented
- **Drift:** -

### REQ-WSH-04 Move to basket
- **Statement:** The user shall be able to move a wishlist item to the basket.
- **Acceptance:**
  - "Move to basket" adds quantity 1 and removes the item from the wishlist (two API calls, not atomic: a failed second call is shown to the user).
  - The control is disabled for out-of-stock items.
- **Source:** user-flow 14
- **Layers:** e2e
- **Status:** deviation
- **Drift:** DRIFT-026, DRIFT-012
