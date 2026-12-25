# Area CATALOG (product list, search, filter, product details)

### REQ-CAT-01 Product list
- **Statement:** The system shall show a paginated list of products, 8 per page, as cards.
- **Acceptance:**
  - Each card shows image, name, category, price, a Details link and an Add to basket button.
  - A failed load shows an error message.
- **Source:** FR-2
- **Layers:** e2e
- **Status:** implemented
- **Drift:** -

### REQ-CAT-02 Pagination
- **Statement:** The product list shall paginate with a total-count-aware control.
- **Acceptance:**
  - Page label reads "Page N", starting at 1.
  - Previous is disabled on page 1; Next is disabled on the last page, including when the last page is exactly full.
  - Pagination controls are shown only when the total number of products exceeds one page.
  - `GET /products` defaults to `size=8`; `page` is 0-based, a negative page is treated as 0, `size` below 5 is raised to 5; results are sorted by id ascending.
  - `GET /products` exposes the total count (response header `X-Total-Count`) so clients can detect the last page.
- **Source:** FR-2, code-only
- **Layers:** api, e2e
- **Status:** deviation
- **Drift:** DRIFT-010

### REQ-CAT-03 Search
- **Statement:** The system shall filter products by a free-text search.
- **Acceptance:**
  - Search matches case-insensitively as a substring of name, description or category.
  - Search resets the list to page 1.
  - Search combines (AND) with category and pagination.
- **Source:** user-flow 5, code-only
- **Layers:** unit, api, e2e
- **Status:** implemented
- **Drift:** DRIFT-002

### REQ-CAT-04 Category filter
- **Statement:** The system shall filter products by category, with the category list taken from the catalog data.
- **Acceptance:**
  - Category buttons are derived from the products served by the API, not hard-coded.
  - Clicking a category shows only products of that category and marks the button `aria-pressed=true`; clicking the active category clears the filter.
  - Selecting a category resets to page 1; pagination works inside the filter.
  - API category filter is exact and case-insensitive; an unknown category returns 200 with an empty list; a blank category means no filter.
  - An empty result shows "No products found.".
- **Source:** user-flow 5, C1
- **Layers:** unit, api, e2e
- **Status:** deviation
- **Drift:** DRIFT-011

### REQ-CAT-05 Add to basket from the list
- **Statement:** The user shall be able to add a product to the basket from the list.
- **Acceptance:**
  - Signed-out users are redirected to `/signin`.
  - Signed-in users add quantity 1; the header count updates.
  - A rejected add (for example stock limit) shows a visible error.
- **Source:** FR-2, FR-7.5, E2E-005
- **Layers:** e2e
- **Status:** deviation
- **Drift:** DRIFT-005

### REQ-CAT-06 Seed data contract
- **Statement:** The demo catalog shall load from `products.json` with a fixed, documented content that tests may rely on.
- **Acceptance:**
  - 39 products in 8 categories (Accessories, Audio, Fitness, Gaming, Home, Office, Photography, Storage).
  - 8 featured products; out-of-stock products are `p-1009` and `p-1030`.
  - First product by id is `p-1001` "Wireless Mouse", price 24.99; Gaming has 4 products.
  - One backend test asserts these invariants.
- **Source:** code-only (products.json)
- **Layers:** unit
- **Status:** implemented
- **Drift:** DRIFT-031

### REQ-PRD-01 Product details content
- **Statement:** The system shall show full product details.
- **Acceptance:**
  - Name, category, description, price, image and stock status ("In stock" / "Out of stock") are shown.
  - "Back to products" returns to the list.
  - An unknown product id shows an error message (API: 404 `Product not found: <id>`).
- **Source:** FR-3, FR-8, user-flow 1
- **Layers:** api, e2e
- **Status:** implemented
- **Drift:** -

### REQ-PRD-02 Quantity and add to basket
- **Statement:** The user shall be able to choose a quantity and add the product to the basket from the details page.
- **Acceptance:**
  - Quantity accepts integers >= 1; values below 1 are clamped to 1.
  - The chosen quantity is added.
  - For an out-of-stock product the Add control is disabled and labelled.
  - A quantity above available stock shows the rejection message.
- **Source:** FR-3, user-flow 6, E2E-007, C2
- **Layers:** e2e
- **Status:** deviation
- **Drift:** DRIFT-005, DRIFT-012

### REQ-PRD-03 Products API
- **Statement:** The backend shall expose product read APIs publicly.
- **Acceptance:**
  - `GET /products` and `GET /products/{id}` need no token.
  - Response fields: `id, name, description, price, imageUrl, category, inStock`.
- **Source:** FR-8
- **Layers:** api
- **Status:** implemented
- **Drift:** DRIFT-017
