# Web UI drift analysis

Root: `example_app/frontend/src` (paths below are relative to it unless prefixed `req/` = `example_app/requirements/`, `docs/` = `example_app/docs/`).
Method: static read of all pages/components/contexts/api.ts against FR, NFR-2/4, user-flows 1-14, e2e-test-plan. Nothing was run; backend rules (stock limits, promo, min order, fee, cancel window) were NOT read, so backend-side claims are marked "unverified". No `data-testid` anywhere in the frontend (grep: none); only one `aria-label` (ProductListPage.tsx:91).

## 1. What the app really does (one row per behaviour)

| Area | Behaviour (as coded) | Evidence |
|---|---|---|
| Layout/nav | Header brand "Example Store"; links Home, Products, Wishlist, "Basket (N)", then email link + "Sign out" when authenticated, else "Sign in". Wishlist and Basket links visible to signed-out users. | components/Layout.tsx:13-31 |
| Home | Hero h1 "Shop everyday essentials", welcome text, buttons "Browse products" and "Open basket"; "Featured products" from `GET /products/featured` rendered as ProductCards with Add-to-basket. No min-4 guarantee in UI; load error shown as text. | pages/HomePage.tsx:26-48 |
| Product card | image, name, category, price, "Details" link, "Add to basket" button. Stock not shown. | components/ProductCard.tsx:12-26 |
| Catalog list | Page size fixed 8; free-text search (server `search` param AND an additional client-side filter on the returned page); 8 hard-coded category toggle buttons (re-click clears); page resets to 0 on search/category change; "No products found." when empty. | pages/ProductListPage.tsx:7-18, 45-63, 91-105 |
| Pagination | Always rendered (even for 1 page). Previous disabled on page 0; Next disabled only when returned page has < 8 items; label "Page N". On a last page that is exactly 8 items Next is enabled and leads to an empty page. | ProductListPage.tsx:77-78, 111-128 |
| Add to basket (list/home/details) | `void addItem(...)`; on 401 redirects to /signin (state.from = current path); any other error is re-thrown inside a `void` promise, i.e. unhandled rejection with NO user-visible message; no success feedback besides header count. | HomePage.tsx:22-24; ProductListPage.tsx:65-67; ProductDetailsPage.tsx:32-35; BasketContext.tsx:62-73 |
| Product details | name, category, description, price, "In stock"/"Out of stock" text, quantity number input (min 1, no max), "Add to basket" (enabled even when out of stock), "Add to wishlist" (signed out -> redirect to /signin; signed in -> message "Added to wishlist" or server error text). "Back to products" link. Load error replaces page. | pages/ProductDetailsPage.tsx:53-97 |
| Basket | Requires auth. Per line: name, unit price, number input (clamped to >=1, PATCH fired on every change event), line total, "Remove". Summary "Items: N", "Subtotal: $", button "Proceed to checkout". Empty state with link. Errors from update/remove are unhandled (void). No explicit "Increase/Decrease" buttons. | pages/BasketPage.tsx:33-62 |
| Basket state mgmt | Basket fetched once on provider mount (and again only via Account reorder, Checkout place-order, Wishlist move). Not refreshed on sign-in, not cleared on sign-out. | context/BasketContext.tsx:58-60; AuthContext.tsx:39-54; grep refreshBasket |
| Checkout shell | Requires auth. If basket empty (including while the initial fetch has not finished) shows "Your basket is empty..." Shows "Step N of 3". Three steps: 1 Shipping, 2 Payment, 3 Review+Place order (there is no separate "Place order" step). | pages/CheckoutPage.tsx:272-286 |
| Shipping step | 5 text fields all HTML5 `required` (browser-native validation only; whitespace-only accepted client-side; no phone/postal format checks; no inline error text). Saved-address dropdown (only if any saved) pre-selects default (or first) address on load and prefills; editing any field deselects it. Checkbox "Save this address for later" (only when no saved address selected); first saved address becomes default automatically. Save failure shown in top error and blocks step 2. | CheckoutPage.tsx:55-113, 287-367 |
| Payment step | Static text; only "Cash on Delivery (COD)"; Back / "Continue to review". Continue calls `POST /checkout/preview`; backend errors (incl. min-order, bad shipping) are shown in the top error line and user stays on step 2. | CheckoutPage.tsx:369-385, 115-129 |
| Review step | Ship-to line, phone, `Payment: {preview.paymentMethod}` (raw API enum, not verified to be human-readable), item lines x qty + line total, promo input + Apply, discount line only if discount > 0, delivery fee line if not null, "Total". No separate subtotal line. | CheckoutPage.tsx:387-438 |
| Promo | Input only on review step. "Apply" re-calls preview with the code; error goes to top error and leaves previous preview. The promoCode STATE (not the applied code) is sent on place-order, so a typed-but-not-applied code is silently applied at placement. No "remove promo" control (clear field + Apply). | CheckoutPage.tsx:131-144, 249-254 |
| Delivery fee | Display-only from preview (`deliveryFee`), no city logic in UI. | CheckoutPage.tsx:432-436 |
| Min order amount | No UI logic; surfaces only as a backend error on "Continue to review" (or place). Not hinted on Basket page. | CheckoutPage.tsx:115-129 |
| Place order | Button "Place order" -> `POST /orders`, but UI deliberately waits 6-8 s random (`Promise.all` with delay), shows full overlay with spinner/progress and messages "Verifying inventory... / Securing connection... / Authorizing payment method... / Finalizing your order... / Preparing confirmation receipt...", burns CPU in 50 ms bursts, and overrides `document.readyState` to 'loading'. Then refreshBasket and navigate to `/checkout/success/:id`. Errors (e.g. stock) shown in top error, basket not cleared. | CheckoutPage.tsx:19-33, 146-271, 446-468 |
| Confirmation | h1 "Order confirmed", "Your order has been placed successfully.", Order ID, Status, Payment method (raw), Total, "Continue shopping". No item list, no shipping info, no discount/fee, no explicit COD wording. Same page is used for "View" of any order (also CANCELLED ones). | pages/OrderSuccessPage.tsx:32-52 |
| Account | Requires auth. Shows email (from JWT claims/auth response). Sections: Change password form, Saved addresses (read-only list + "Default" tag + add-address form with "Set as default"), Your orders. | pages/AccountPage.tsx:132-306 |
| Account orders | Per order: id, `status · paymentMethod`, total, "View", "Reorder" (for ALL statuses), "Cancel order" only when status === 'PLACED_COD'. Cancel/reorder error is put in the shared `error`, which REPLACES the entire orders list (render branch `error ?`). Reorder: refreshBasket + message "Reordered into basket (N items). Skipped K out-of-stock item(s)."; no navigation to basket. Cancel: row updated + "Order X cancelled." | AccountPage.tsx:93-130, 255-305 |
| Change password | current + new (no confirm, no client policy). Success => `signOut()` + navigate /signin silently (no success message; `from` = /products). Error shown above form. | AccountPage.tsx:77-91, 141-169 |
| Saved addresses | Create (account page or checkout) and list. NO edit, NO delete, NO "make default" for an existing address in the web UI. | AccountPage.tsx:171-253; api.ts:151-183 (only getAddresses/createAddress exist) |
| Wishlist | Route requires auth. Lists items: name link, category, price, stock text, "Move to basket" (qty 1; addBasketItem then removeWishlistItem then refreshBasket; enabled even if out of stock) and "Remove". Empty state. Wishlist add exists only on Product Details (no button on list cards). | pages/WishlistPage.tsx:29-90 |
| Sign in | email+password (HTML5 required/type=email); on success navigate to `state.from` or `/products`; server error text shown above form; link to sign-up. | pages/SignInPage.tsx:19-33 |
| Sign up | email+password; on success user is auto signed-in and sent to `/products` (ignores `from`); page text "This demo stores users in memory in the auth service." Duplicate/weak password errors are whatever the auth service returns. | pages/SignUpPage.tsx:14-27, 32 |
| Session | JWT in cookie `access_token`, Max-Age 1 day, SameSite=Lax (not HttpOnly/Secure), Bearer header on includeAuth calls. `isAuthenticated` = cookie present; JWT `exp` never checked; user email decoded from claims on reload. | AuthContext.tsx:22-34,59; auth/cookies.ts:1-5; api.ts:29-35 |
| Route protection | RequireAuth wraps account, wishlist, basket, checkout, checkout/success/:id -> `<Navigate to="/signin" state.from>`. Public: /, /products, /products/:id, /signin, /signup. Unknown path -> redirect to `/`. | AppRoutes.tsx:18-65; RequireAuth.tsx:8-10 |
| 401 handling | Only BasketContext redirects to /signin on 401. Other pages (Account, Wishlist, Checkout, Details-wishlist) just show the error text. | BasketContext.tsx:35,48-50 vs other pages |

## 2. Drift items

Kinds: A = requirement not met / met differently; B = undocumented behaviour; C = docs contradict docs/code; D = vague / untestable requirement.

| id | kind | req ref | evidence | description | recommended resolution |
|---|---|---|---|---|---|
| UI-D01 | A | FR-7.5, FR-4, user-flow 1/2, E2E-015 | context/BasketContext.tsx:58-60; AuthContext.tsx:39-54; Layout.tsx:20 | Basket context is loaded once on app mount: after SPA sign-in the basket (header count, Basket page, Checkout "basket is empty") stays stale/empty until reload, and after sign-out the previous user's basket stays in memory, so user B can see user A's basket in the UI (server is still user-scoped). Unverified at runtime, but follows directly from the code. | Change app: refresh basket on auth change and clear it on sign-out; reason: user-scoping is a stated FR and E2E-015 would expose it. |
| UI-D02 | A | flow 6, FR-4 | HomePage.tsx:22-24; ProductListPage.tsx:65-67; ProductDetailsPage.tsx:32-35; BasketPage.tsx:38-41; BasketContext.tsx:62-86 | "Basket rejects quantities above available stock": the backend rejection is thrown inside `void` promises, so the UI shows no error and no feedback; basket page number input silently reverts nothing. User cannot see why add/update failed. | Change app: catch and display add/update/remove errors; reason: flow 6 expected result is untestable at UI level otherwise. |
| UI-D03 | A | FR-5 (steps 1-4) | CheckoutPage.tsx:16, 284, 387-447 | FR-5 lists 4 steps (shipping, payment, review, place order); UI has 3 steps, "Place order" is a button on step 3 ("Step N of 3"). | Change requirement: list 3 UI steps with Place order as the action of review; reason: UX is sensible, tests already follow it. |
| UI-D04 | A | FR-5.1, NFR-4 | CheckoutPage.tsx:310-351 | Required-field validation is browser-native `required` only: whitespace-only values pass client-side, no per-field messages near the field, no format rules; NFR-4 asks for "validation errors near relevant fields". Backend validation message appears only in the top error line. | Change requirement (state exactly which fields are required and that errors may be browser-native/top-of-form) or change app (inline errors); recommend change requirement for demo baseline. |
| UI-D05 | A | FR-6 | OrderSuccessPage.tsx:32-52 | FR-6 requires "Order summary" and "Confirmation message indicating COD"; page shows only id, status, payment enum and total, with a generic message that never says cash on delivery; no items/shipping/discount/fee. (flow 4 only demands status, payment method, total and is met.) | Change app (add items + "pay on delivery" text) or relax FR-6 to flow 4 wording; recommend change requirement to flow-4 list because summary is a loose term (see UI-D18). |
| UI-D06 | A | FR-9, flow 10 | AccountPage.tsx:259-261 | A failed cancel/reorder sets the shared `error`, which replaces the whole orders list with the error text, so the user cannot retry or see orders until reload. | Change app: separate action error from list-load error; reason: defect, flow 10 step 4 ("attempt cancel again") expects a clear rejection and continued usability. |
| UI-D07 | A | flow 9 | AccountPage.tsx:171-253; api.ts:151-183 | Flow 9 step 4 "Edit or delete a saved address" and "Mark one address as default" (for existing address) and "Deleting the default clears default" have no web UI and no api.ts functions. Default can only be chosen when creating. Parity checklist says "Saved shipping addresses: implemented". | Change doc: reduce flow 9 / checklist to create+list+select; or implement. Recommend change doc, reason: backend may support it (unverified) but web does not. |
| UI-D08 | A | flow 14 | WishlistPage.tsx:76-80; ProductCard.tsx:19-26; ProductDetailsPage.tsx:91 | Flow 14 says add to wishlist "from Product Details (or List)": list/home cards have no wishlist control. OOS products: UI neither blocks nor labels the action; "Move to basket" is enabled for out-of-stock rows. Flow 14 says OOS handling "follows explicit product rule" but no rule is written. | Change requirement: state "details page only" and the explicit OOS rule; reason: avoid ambiguity. |
| UI-D09 | A | flow 7 | CheckoutPage.tsx:131-144, 249-254, 412-425 | Flow 7: preview then "place order with the same promo code". UI sends the current input text on place, not the last successfully applied code; invalid typed code after a valid apply (or never applied) changes the charged total vs. displayed total (placement may fail or discount silently differ). Promo is only enterable on review step (flow allows "review (or shipping)"). No remove-promo control. | Change app: send `preview.promoCode` / disable Place while input differs from applied; reason: displayed total must equal charged total. |
| UI-D10 | A | flow 5 | ProductListPage.tsx:9-18, 55-63 | Category filter uses a hard-coded list of 8 categories in the UI instead of categories from data; any new category in the catalogue is unreachable. "Optionally combine with search": the UI additionally filters the server page client-side (duplicate filtering, can hide server-matched rows if matching semantics differ). | Change app (source categories from API / drop client filter) or document the fixed list; recommend document in requirement for baseline. |
| UI-D11 | A | FR-2 | ProductListPage.tsx:77-78, 111-128 | FR-2: pagination controls shall be shown "if total number of products is more than default" and Next disabled on last page. UI always renders controls and decides last-page by `returned < 8`; if the final page holds exactly 8 items Next stays enabled and opens an empty page; with <=8 total products controls still shown. | Change app (use total count or fetch size+1) for the Next rule; for "only when > 8" change requirement to "always shown" or fix app. |
| UI-D12 | A | FR-2, FR-3, NFR-4 | ProductCard.tsx:12-26; ProductDetailsPage.tsx:73, 88-90 | Card shows category (not required) but not stock; details shows stock status text but "Add to basket" and quantity (no max) stay enabled for out-of-stock products, relying on silent backend rejection (see UI-D02). | Change app: disable/label OOS add; or change requirement to state add is allowed and rejected by backend with a message. |
| UI-D13 | A | FR-4 | BasketPage.tsx:33-42 | FR-4/E2E-008 require "Increase quantity", "Decrease quantity" actions; UI offers a number input (each keystroke triggers a PATCH, minimum clamp 1) and "Remove". There is no way to reach 0 by decrement; removing is the only route. E2E-008 steps "Click Increase/Decrease" cannot be performed as written. | Change requirement/e2e plan: "set quantity via numeric field (>=1) or remove"; reason: matches implementation and parity with API. |
| UI-D14 | A | flow 13 | AccountPage.tsx:82-84 | Flow 13 does not say the user is signed out after a password change; UI logs out and redirects to sign-in with no success message; no confirm-password and no client-side policy (policy is server-side, C11). | Change doc: add "user is signed out and must sign in again; no confirmation text"; recommend also adding a success message (change app, low priority). |
| UI-D15 | A | FR-7.4, FR-7.5 | AuthContext.tsx:59; auth/jwt.ts; BasketContext.tsx:35-50; AccountPage.tsx:46-49 | `isAuthenticated` = cookie exists; expiry of JWT is not checked. With an expired/invalid token, protected pages render and then show raw API errors (only BasketContext redirects on 401). FR-7.5 says unauthenticated access "shall be redirected to a sign-in form". | Change app: treat 401 globally as sign-out+redirect; or narrow FR-7.5 wording to "no token". |
| UI-D16 | A | FR-1 | HomePage.tsx:28-39; Layout.tsx:13-15, 17-20 | FR-1 "App title": app shows brand "Example Store" in header and hero heading "Shop everyday essentials"; which is "the title" is undefined. "Navigation links to product list and basket" met (header + hero). Featured "at least 4" depends entirely on backend data (unverified). | Change requirement: name the exact title text and data precondition. |
| UI-D17 | B | none | CheckoutPage.tsx:19-33, 146-271, 446-468 | Undocumented artificial 6-8 s checkout delay with overlay, CPU-burn simulation, `document.readyState` override to 'loading', and fake step text ("Authorizing payment method...", "Securing connection...") that contradicts COD with no authorization (FR-5.2). It makes tests slow/flaky (needs >=10 s timeouts), distorts NFR-2 timings, and perturbs coverage/perf metrics. Looks like an intentional demo "perf/flakiness" feature (intent: unverified). | Change requirement/doc: if intentional, document as "demo latency simulation (config flag)"; reason: otherwise it is an unexplained 8 s wait. Recommend gating behind a flag and defaulting off for the clean baseline. |
| UI-D18 | B | none | ProductListPage.tsx:83-90 | Free-text search (name/description/category) exists in UI and API but is in no FR (only mentioned in flow 5 as "optionally combine with search"). | Change requirement: add FR for search semantics (case-insensitive, fields). |
| UI-D19 | B | none | CheckoutPage.tsx:55-75, 353-363 | Auto-prefill of default/first saved address on checkout load, and "Save this address for later" checkbox, auto-default of the first saved address. Flow 9 mentions saving but not auto-prefill or the first-address-becomes-default rule. | Change doc: add to flow 9 as explicit rules. |
| UI-D20 | B | none | WishlistPage.tsx:39-49; ProductDetailsPage.tsx:37-51 | Move-to-basket is quantity 1 and not atomic (add, then remove from wishlist; failure of second step leaves item in both); wishlist link visible in nav for signed-out users, leads to sign-in. Not in any requirement beyond flow 14. | Change doc: specify qty 1; ok to leave atomicity as known limitation. |
| UI-D21 | B | none | AccountPage.tsx:283-290 | Reorder is offered on every order including CANCELLED; after reorder the user stays on Account (basket not opened) while flow 11 step 3 says "Review basket". | Change doc: "Reorder available for any order; result message shown on Account". |
| UI-D22 | B | none | SignUpPage.tsx:20, 32; SignInPage.tsx:19 | Sign-up auto signs in and always lands on /products; sign-in lands on `from` else /products. E2E-002 calls this "implementation-specific". Informational text "This demo stores users in memory" is user-visible. | Change requirement: pin down post-signup behaviour (auto-signed-in, redirected to /products). |
| UI-D23 | B | none | OrderSuccessPage.tsx:34-35; AccountPage.tsx:280 | The "View" link for any order reuses the confirmation page, so a cancelled/old order displays "Order confirmed / Your order has been placed successfully." There is no order-details view; flow 10 "Open Account -> order details" maps to this. | Change app (neutral heading for non-fresh orders) or doc ("View opens confirmation page"). |
| UI-D24 | B | none | CheckoutPage.tsx:272-280 | Direct visit to /checkout (or reload) briefly renders "Your basket is empty" while the basket fetch is in flight (context `loading` ignored); after successful placement the basket refresh also flashes this message before navigation. Not documented; can make E2E assertions flaky. | Change app: respect `loading`. |
| UI-D25 | C | README "Out of Scope (MVP)" vs FR-7, FR-9, flows 7-14 | req/README.md:166-172 vs req/functional-requirements.md:86-138; docs/user-flows.md:82-196 | README lists "User authentication and account management" and "Promotions and coupons" as out of scope, while FR-7/FR-9 require auth and account page and flows 7, 9, 13 implement promo, saved addresses, password change. README "In Scope" also omits auth, account, wishlist, etc. Also "Inventory management dashboard" fine. | Change doc: rewrite README scope to match FRs. |
| UI-D26 | C | docs/user-flows.md vs code | docs/user-flows.md:203-219 vs UI-D07 | Web parity checklist claims "Saved shipping addresses: implemented" and "Order cancellation/Reorder implemented" while edit/delete/set-default UI is absent (UI-D07). Flows 5-14 are not mapped to any FR number (FR set stops at FR-10), so req/e2e-test-plan "Coverage Map" (FR-1..FR-9) contains no scenario for flows 5-14. | Change doc: add FR-11..FR-20 (one per C1-C13) and extend e2e plan, or mark checklist items "partially". |
| UI-D27 | C | e2e-test-plan vs code | req/e2e-test-plan.md:21 vs frontend (grep) | Plan recommends stable `data-testid`; the frontend has none (only role/label/text locators possible). Plan also says E2E-002 "Sign out (if available)" - available in header (Layout.tsx:24). E2E-002/E2E-005 expect the post-signup session; E2E-008 uses "Increase quantity" (UI-D13). E2E-013 does not mention the 6-8 s wait (UI-D17). | Change app (add data-testids) or change plan to role/text locators; recommend adding testids for the demo (needed for traceability). |
| UI-D28 | C | req/README.md:176-178 vs mobile status | docs/user-flows.md:235-238 | Mobile checklist says Reorder/Change password/Wishlist "planned" while FR-10 "same core business flow" and README treat parity as required; web-only features. Out of this analysis' scope, noted for consistency. | Change doc: clarify FR-10 covers core flow only. |
| UI-D29 | C | FR-7.1 vs UI text | SignUpPage.tsx:32 | UI copy exposes implementation detail ("stores users in memory in the auth service"); FR-7.1 states it, so consistent, but no requirement asks for displaying it. Minor. | Change app or accept as demo notice. |
| UI-D30 | D | NFR-2 | req/non-functional-requirements.md:11-12 | "Basket update operations reflected in UI within 300 ms under normal local conditions" and "product list < 500 ms for local dev data set": measurement point, data-set size and percentile undefined; "reflected in UI" is async awaiting API (BasketContext waits for server response). Also contradicted in spirit by 6-8 s checkout delay (not a basket op). | Change requirement: define measure (e.g. p95 of API call, Playwright timing from click to count change). |
| UI-D31 | D | NFR-4 | req/non-functional-requirements.md:21-22 | "UI flows shall be clear and consistent across web and mobile" and "validation errors near relevant fields" are not testable as written (what is consistent? what is near?). UI today mixes browser tooltips, top-of-page errors, and silent failures (UI-D02). | Change requirement: replace by checkable statements (e.g. each form shows server error text in an element adjacent to the form; labels identical across platforms for a given list). |
| UI-D32 | D | FR-1/FR-3/FR-5.2 wording | req/functional-requirements.md:6, 29, 62 | "short welcome content", "stock status", "only one payment option" lack exact observable text; stock status is a bool rendered as "In stock"/"Out of stock" (ProductDetailsPage.tsx:73) with no low-stock notion; payment label shown as "Cash on Delivery (COD)" on step 2 but raw enum on review/confirmation. | Change requirement: fix label strings, define stock states. |
| UI-D33 | D | flows 8, 12 | docs/user-flows.md:97-125, 157-169 | "known city", "default fee", "free-delivery threshold (if configured)", "configured minimum", "cancellable window" give no concrete values, so expected results are not testable from docs alone; UI gives no hint of any of them (UI shows only returned numbers/errors). | Change requirement: add the concrete config values (fee table, threshold, min amount, window) from backend (not read here). |
| UI-D34 | D | FR-5.4 / FR-6 / flow 3 | CheckoutPage.tsx:398; OrderSuccessPage.tsx:40-44; docs/user-flows.md:38-39 | Docs say order status `PLACED_COD` and payment `CASH_ON_DELIVERY`; UI prints API strings verbatim, which makes the visible text those enums (unverified against backend), and nothing says whether UI should show them as-is or humanised. | Change requirement: state that UI shows the enum strings (testable) or specify labels. |

Counts: A = 16 (D01-D16), B = 8 (D17-D24), C = 5 (D25-D29), D = 5 (D30-D34); total 34.
Most important: UI-D01 (basket not refreshed/cleared on auth change), UI-D02 (stock/limit errors silent), UI-D25 (README out-of-scope contradicts FR-7/FR-9 and flows), UI-D17 (hidden 6-8 s checkout delay and fake auth text), UI-D09 (promo applied at place may differ from displayed), UI-D06 (cancel failure hides order list), UI-D26 (flows 5-14 have no FR numbers / e2e coverage).

## 3. Candidate requirements (atomic, testable)

Format: statement | source.

### HOME
- Home page shows a hero heading and welcome text mentioning cash-on-delivery checkout | FR-1 / code only (HomePage.tsx:29-30)
- Home page shows a "Featured products" section populated from `/products/featured` | FR-1 / flow 1
- Featured section lists at least 4 products (data dependent) | FR-1
- Each featured card shows image, name, category, price, Details link, Add-to-basket | FR-2 (card) / code only
- Home offers "Browse products" -> /products and "Open basket" -> /basket | FR-1 / code only
- Header always shows Home, Products, Wishlist, Basket (N) links; signed-in header shows user email link and Sign out; signed-out shows Sign in | code only
- Unknown URL redirects to home | code only (AppRoutes.tsx:64)

### CATALOG
- Product list shows 8 products per page | FR-2
- Each card shows image, name, price, Details link, Add to basket | FR-2
- Previous is disabled on page 1; Next is disabled on the last page | FR-2
- Page label shows "Page N" starting at 1 | FR-2 / code only
- Pagination controls are shown (always, in current build) | FR-2 / UI-D11
- Search text filters by name/description/category and resets to page 1 | flow 5 / code only
- Category buttons (Accessories, Audio, Fitness, Gaming, Home, Office, Photography, Storage) filter the list; clicking the active one clears it | flow 5
- Selecting a category resets to page 1 and pagination still works inside the filter | flow 5
- Empty result shows "No products found." | flow 5 (empty list not an error)
- Load failure shows an error message | code only
- Adding to basket while signed out redirects to /signin | FR-7.5 / E2E-005

### PRODUCT
- Details page shows name, category, description, price, image, "In stock"/"Out of stock" | FR-3 / flow 1
- Quantity field accepts integers >= 1 (values < 1 are clamped to 1) | FR-3 / code only
- Add to basket adds the chosen quantity | FR-3
- "Back to products" returns to the list | code only
- Add to wishlist signed-out redirects to /signin; signed-in shows "Added to wishlist" | flow 14
- Unknown product id shows an error message | code only

### BASKET
- Basket page is reachable only when signed in | FR-7.5
- Basket lists each item with name, unit price, quantity, line total | FR-4
- Changing quantity updates line total, item count and subtotal | FR-4 / flow 2
- Quantity cannot be set below 1 through the field | code only
- Remove deletes the item and updates totals | FR-4
- Basket shows "Items: N" and "Subtotal" | FR-4
- Empty basket shows "Your basket is empty." and a link to products | code only
- Quantity above available stock is rejected (UI currently shows no message) | flow 6 / UI-D02
- Header count "Basket (N)" equals total items | code only
- "Proceed to checkout" navigates to /checkout | FR-5

### CHECKOUT
- Checkout opens on step 1 "Shipping information" with label "Step 1 of 3" | FR-5 / code only
- Shipping form has Full name, Phone number, Address line, City, Postal code, all required | FR-5.1
- Form cannot be submitted with an empty required field | FR-5.1 / E2E-010
- Saved-address dropdown appears only when saved addresses exist and preselects the default (or first) | flow 9
- Selecting a saved address prefills the five fields; editing a field reverts to "Enter a new address" | flow 9
- "Save this address for later" saves the address on Continue; the first saved address becomes default | flow 9 / code only
- Step 2 shows only "Cash on Delivery (COD)" and no card fields | FR-5.2 / E2E-011
- "Continue to review" requests a preview; backend errors (e.g. below minimum) keep the user on step 2 with message | flow 12
- Review shows ship-to name/address/city/postal, phone, payment method, items with qty and line total, total | FR-5.3
- Promo code applied via "Apply" updates discount line and total; invalid code shows an error | flow 7
- Delivery fee line appears when the preview returns a fee | flow 8
- Total on review equals total of the placed order | flow 3/7
- "Back" returns to previous step keeping entered data | code only
- Place order shows a processing overlay for 6-8 s (current build) | code only / UI-D17
- Successful placement clears the basket and redirects to /checkout/success/:orderId | FR-5.4
- Failed placement (e.g. stock) shows error and keeps basket | flow 6
- Checkout with empty basket shows "Your basket is empty. Add products before checkout." | code only

### ORDER
- Confirmation shows "Order confirmed", Order ID, Status, Payment method, Total | FR-6 / flow 4
- New order status is PLACED_COD and payment CASH_ON_DELIVERY | FR-5.4 / flow 3
- "Continue shopping" goes to /products | flow 4
- A user cannot load another user's order (error shown) | FR-7.5 / E2E-015
- Confirmation route requires sign-in | FR-7.5

### ACCOUNT
- Account page shows the signed-in email | FR-9 / E2E-014
- Account page lists the user's orders with id, status, payment method, total | FR-9
- Empty orders show "You have no orders yet." | code only
- "View" opens /checkout/success/:orderId for that order | code only
- "Cancel order" appears only for PLACED_COD orders and changes status to CANCELLED with message "Order X cancelled." | flow 10
- Reorder adds in-stock lines to basket and reports skipped lines count | flow 11
- Change password with valid current + new password signs the user out and redirects to sign-in | flow 13
- Change password with wrong current/weak/identical password shows an error | flow 13
- Add address form saves an address and lists it with "Default" tag when default; first address is default automatically | flow 9
- Account route requires sign-in | FR-7.5 / E2E-016

### WISHLIST
- Wishlist page requires sign-in | FR-7.5 / flow 14
- Shows name link, category, price, stock text per item | flow 14
- "Move to basket" adds quantity 1 to basket and removes item from wishlist | flow 14
- "Remove" removes the item | flow 14
- Empty wishlist shows "Your wishlist is empty." | code only
- Wishlist is user-scoped | flow 14

### AUTH-UI
- Sign-in form has Email (type=email) and Password, both required | FR-7.3
- Valid sign-in stores `access_token` cookie, shows email in header, navigates to `from` or /products | FR-7.3/7.4
- Invalid credentials show the server message and keep the user on /signin | FR-7.3 / E2E-002
- Sign-up form has Email and Password; success signs in and goes to /products | FR-7.2 / E2E-002
- Duplicate email on sign-up shows an error | FR-7.2 / E2E-003
- Sign out deletes the cookie and shows "Sign in" in the header | FR-7.4 / code only
- Authenticated API calls carry `Authorization: Bearer <token>` | FR-7.4
- Protected routes (/basket, /checkout, /checkout/success/:id, /account, /wishlist) redirect to /signin when signed out and return to the origin path after sign-in | FR-7.5 / E2E-016
- Sign-in and sign-up pages link to each other | code only
