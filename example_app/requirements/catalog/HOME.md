# Area HOME

### REQ-HOME-01 Home page content
- **Statement:** The system shall show a home page with the brand "Example Store" in the header and a hero heading with welcome text that mentions cash-on-delivery checkout.
- **Acceptance:**
  - Header brand "Example Store" links to `/`.
  - Hero heading and welcome text are visible on `/`.
- **Source:** FR-1, code-only (HomePage.tsx)
- **Layers:** e2e
- **Status:** implemented
- **Drift:** DRIFT-009

### REQ-HOME-02 Featured products
- **Statement:** The home page shall list featured products loaded from `GET /products/featured`.
- **Acceptance:**
  - At least 4 featured products are shown (seed data: 8, one out of stock).
  - Each card shows image, name, category, price, a Details link and an Add to basket button.
  - Featured endpoint returns only featured products sorted by id ascending.
- **Source:** FR-1, user-flow 1, C13
- **Layers:** api, e2e
- **Status:** implemented
- **Drift:** DRIFT-032

### REQ-HOME-03 Navigation
- **Statement:** The header and home page shall provide navigation to the main areas.
- **Acceptance:**
  - Header always shows Home, Products, Wishlist and Basket (N) links.
  - Signed-in header shows the user email (link to `/account`) and Sign out; signed-out header shows Sign in.
  - Home offers "Browse products" -> `/products` and "Open basket" -> `/basket`.
- **Source:** FR-1, code-only
- **Layers:** e2e
- **Status:** implemented
- **Drift:** -

### REQ-HOME-04 Unknown route
- **Statement:** The web app shall redirect any unknown URL to the home page.
- **Acceptance:**
  - Visiting `/no-such-page` ends on `/`.
- **Source:** code-only (AppRoutes.tsx)
- **Layers:** e2e
- **Status:** implemented
- **Drift:** DRIFT-002
