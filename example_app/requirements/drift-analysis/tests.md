# Test inventory, requirement mapping and drift analysis

Root: `F:\epm_backup\epm\@Demo\unified-demo-2027-jan\ecommerce-demo-javascript`
Read-only analysis. Nothing in the repo was changed.

Path shorthands used below:
- `PW/` = `automation/e2e/tests/`
- `JB/` = `example_app/backend/src/test/java/com/example/ecommerce/`
- `JA/` = `example_app/auth/src/test/java/com/example/auth/`
- `REQ/` = `example_app/requirements/`, `DOCS/` = `example_app/docs/`
- Java line numbers are the real file lines of the `void` declaration (the `@Test` is the line above).

## 0. Totals

| Layer | Count | Notes |
|---|---|---|
| e2e (Playwright UI) | 24 | 5 spec files; 14 titled `E2E-0xx`, 10 titled `Cn` |
| api-webmvc (`@WebMvcTest` / standalone MockMvc, service mocked) | 21 | JA 1, JB 20 |
| integration (`@SpringBootTest`) | 10 | OrderFlowIntegrationTest 7, AuthChangePasswordIntegrationTest 1, two `contextLoads` (both tagged `unit`) |
| unit (plain JUnit/Mockito) | 39 | AuthService 3, Address 2, Basket 10, Order 9, Product 14, Wishlist 1 |
| **Total** | **94** | 24 e2e + 70 Java (6 auth, 64 backend) |

Important context: `DOCS/incremental-changes.md` states that gaps are left in the tests on purpose (Drill4J signal), with a "Cover" and "Gap" column per track C1..C13. Most T1 items for user flows 5-14 below are therefore intentional gaps. They are still listed, because the new demo plan needs an explicit decision for each one: close it, or record it as a known gap in the requirements.

Not in the inventory: `automation/e2e/node_modules`, `test-results/`, `playwright-report/`. Two stale failure artifacts exist in `test-results/` (Dec 26 00:56-00:57, for C1 and C2). They are used as evidence in section 3.

---

## 1. Test inventory (every test)

Requirement column: FR-x / NFR-x / UF n (user flow n). "none" = covers no written requirement.

### 1.1 Playwright e2e (24)

| ID | File:line | Test name | Verifies | Requirements |
|---|---|---|---|---|
| PW-01 | PW/auth.spec.ts:10 | E2E-002 Sign up and sign in (web) | Sign up via UI, sign out, sign in again; header shows the email link | FR-7.2, FR-7.3, FR-7.4(partial) |
| PW-02 | PW/auth.spec.ts:18 | E2E-003 Duplicate sign up is rejected | Second sign-up with same email shows `p.error` and stays on "Create account" | FR-7.2 |
| PW-03 | PW/auth.spec.ts:32 | C10 Change password sign out and sign in with new password | Account change-password form, redirect to /signin, login with new password | UF 13 (happy path) |
| PW-04 | PW/auth.spec.ts:50 | C11 Signup with valid credentials under new rules | Sign up with a valid password lands on /products and shows the email link (same as the `signUp` helper) | UF 13 / C11 (happy path), FR-7.2 |
| PW-05 | PW/home-navigation.spec.ts:10 | E2E-001 Home renders, featured products, navigation, and basket redirects when signed out | Title, welcome heading, "Featured products", exactly 8 cards, nav to Products and Home, Basket redirects to /signin | FR-1, FR-7.5, UF 1 |
| PW-06 | PW/home-navigation.spec.ts:30 | C13 Home featured section loads from featured API | Featured heading and exactly 8 cards (duplicate of PW-05 lines 14-17) | FR-1, UF 1 |
| PW-07 | PW/wishlist.spec.ts:10 | C12 Add to wishlist open list and remove | Sign up, open details, add to wishlist, open Wishlist page, product link present, Remove, empty message | UF 14 (happy path) |
| PW-08 | PW/products-and-basket.spec.ts:16 | E2E-004 Product list shows cards and opens details | First card has img, heading, `.price`; Details link opens /products/{id}; heading and "In stock/Out of stock" visible | FR-2, FR-3(stock status only), UF 1 |
| PW-09 | PW/products-and-basket.spec.ts:31 | E2E-005 Add to basket from list requires auth | Signed-out click on Add to basket redirects to /signin | FR-7.5, FR-2 |
| PW-10 | PW/products-and-basket.spec.ts:39 | E2E-006 Add to basket from list as signed-in user | Sign up, add first product, open basket; 1 row; "Items:" and "Subtotal:" labels present | FR-2, FR-4, UF 2 |
| PW-11 | PW/products-and-basket.spec.ts:52 | E2E-007 Product details: set quantity and add to basket | Quantity 2 on details, add, basket row quantity input = 2 | FR-3, FR-4, UF 2 |
| PW-12 | PW/products-and-basket.spec.ts:69 | E2E-008 Basket update/remove updates UI | Edit quantity input 1 to 2 to 1, Remove, "Your basket is empty." | FR-4, UF 2 |
| PW-13 | PW/products-and-basket.spec.ts:88 | C1 Select category filter updates product list | Click "Gaming"; `aria-pressed`; every card contains "Gaming" | UF 5 (happy path) |
| PW-14 | PW/products-and-basket.spec.ts:105 | C2 Add valid quantity within stock from product details | Optionally sets quantity 2, adds, basket shows a row | UF 6 (happy path, weak) |
| PW-15 | PW/checkout-account-and-protection.spec.ts:44 | E2E-009..013 Full checkout flow to confirmation; basket cleared | Start checkout, step 1 of 3, empty submit blocked, fill shipping, COD text, review labels, place order, confirmation labels, basket empty | FR-5, FR-5.1(partial), FR-5.2(partial), FR-5.3(partial), FR-5.4, FR-6(partial), UF 3, UF 4(partial) |
| PW-16 | PW/checkout-account-and-protection.spec.ts:93 | E2E-014 Account shows signed-in email and orders list after placing an order | Place order via UI, open Account, email shown, "Your orders" and exactly 1 row | FR-9, FR-8(indirect) |
| PW-17 | PW/checkout-account-and-protection.spec.ts:112 | E2E-015 Basket and orders are user-scoped (User A vs User B) | A places an order, B signs up, B basket empty and "no orders yet" | FR-7.5 (orders only, see TST-D36) |
| PW-18 | PW/checkout-account-and-protection.spec.ts:136 | E2E-016 Protected routes redirect to sign-in when signed out | /basket and /account redirect to /signin | FR-7.5 |
| PW-19 | PW/checkout-account-and-protection.spec.ts:146 | C3 Checkout with in-stock basket places COD order | Full checkout, then any of PLACED_COD / Cash on Delivery / CASH_ON_DELIVERY text | UF 6 / C3 (happy path, weak), FR-5.4 |
| PW-20 | PW/checkout-account-and-protection.spec.ts:159 | C4 Enter valid promo SAVE10 and place discounted order | Apply SAVE10 on review, "Promo SAVE10:" appears, total changes, place | UF 7 (happy path) |
| PW-21 | PW/checkout-account-and-protection.spec.ts:190 | C5 Checkout review shows Austin delivery fee | City Austin gives "Delivery fee: $5.00" on review | UF 8 (happy path) |
| PW-22 | PW/checkout-account-and-protection.spec.ts:210 | C6 Save address on Account and place order with saved address | Save address on Account, checkout pre-fills from saved address, "Ship to", place | UF 9 (happy path) |
| PW-23 | PW/checkout-account-and-protection.spec.ts:248 | C7 Place COD order then cancel from Account | Order shows PLACED_COD, Cancel order, CANCELLED shown, no cancel button left | UF 10 (happy path) |
| PW-24 | PW/checkout-account-and-protection.spec.ts:268 | C8 Reorder in-stock order updates basket | Reorder from Account, "Reordered into basket", basket has 1 row | UF 11 (happy path) |

### 1.2 auth module Java (6)

| ID | Layer | File:line | Test name | Verifies | Requirements |
|---|---|---|---|---|---|
| JV-01 | integration | JA/api/AuthChangePasswordIntegrationTest.java:~35 | changePasswordShouldReturn200AndAllowSignInWithNewPassword | Real context: signup 201, signin 200 with token, change-password 200, signin with new password (fixed email `c10-api@example.com`) | FR-7.2, FR-7.3, UF 13 |
| JV-02 | api-webmvc | JA/api/AuthControllerWebMvcTest.java:36 | signUpShouldReturnCreatedForValidPayload | POST signup returns 201 with userId/email/token (service mocked) | FR-7.2 |
| JV-03 | integration (tagged `unit`) | JA/AuthApplicationTests.java:12 | contextLoads | Spring context starts; no assertion | FR-7.1 (smoke only) |
| JV-04 | unit | JA/service/AuthServiceTest.java:27 | signUpShouldReturnTokenForNewUser | Signup normalizes email (trim/lowercase) and returns userId and token | FR-7.2, FR-7.4 (token issued) |
| JV-05 | unit | JA/service/AuthServiceTest.java:36 | signUpShouldSucceedWithValidEmailAndPasswordUnderPolicy | Same assertions as JV-04 with a different email (duplicate) | FR-7.2, UF 13 (C11 happy path) |
| JV-06 | unit | JA/service/AuthServiceTest.java:45 | changePasswordShouldSucceedWithValidCurrentPassword | Change password, then sign in with the new one | UF 13 |

### 1.3 backend module Java (64)

| ID | Layer | File:line | Test name | Verifies | Requirements |
|---|---|---|---|---|---|
| JV-07 | api-webmvc | JB/api/AddressControllerWebMvcTest.java:41 | createAddressShouldReturnCreatedPayload | POST /addresses returns 201 and mapped payload (service mocked) | UF 9 |
| JV-08 | api-webmvc | JB/api/AddressControllerWebMvcTest.java:93 | listAddressesShouldReturnPayload | GET /addresses maps list | UF 9 |
| JV-09 | api-webmvc | JB/api/BasketControllerWebMvcTest.java:46 | getBasketShouldReturnBasketPayload | GET /basket maps items, totalItems, subtotal | FR-4, FR-8 |
| JV-10 | api-webmvc | JB/api/BasketControllerWebMvcTest.java:66 | addBasketItemWithinStockLimitShouldReturnCreated | POST /basket/items 201 and mapping (service mocked, so the stock limit is not exercised) | FR-4, FR-8, UF 2, UF 6 (name only) |
| JV-11 | api-webmvc | JB/api/BasketControllerWebMvcTest.java:96 | updateBasketItemShouldReturnUpdatedBasket | PATCH /basket/items/{id} 200 | FR-4, FR-8 |
| JV-12 | api-webmvc | JB/api/BasketControllerWebMvcTest.java:122 | removeBasketItemShouldReturnNoContent | DELETE returns 204 | FR-4, FR-8 |
| JV-13 | api-webmvc | JB/api/OrderControllerWebMvcTest.java:54 | previewCheckoutShouldMapRequestAndReturnPreviewPayload | POST /checkout/preview maps request/response, COD, fee 5.00 (mock returns it) | FR-5.3, FR-8, UF 3 |
| JV-14 | api-webmvc | JB/api/OrderControllerWebMvcTest.java:98 | previewCheckoutShouldReturnDeliveryFeeForKnownCity | Identical body and assertions to JV-13 (duplicate) | UF 8 (nominal; real fee logic is mocked out) |
| JV-15 | api-webmvc | JB/api/OrderControllerWebMvcTest.java:138 | placeOrderShouldReturnCreatedOrderPayload | POST /orders 201, status PLACED_COD, COD | FR-5.4, FR-8, UF 3 |
| JV-16 | api-webmvc | JB/api/OrderControllerWebMvcTest.java:183 | placeOrderWithSavedAddressIdShouldResolveShippingAndPlace | `addressId` resolved to shipping info | UF 9 |
| JV-17 | api-webmvc | JB/api/OrderControllerWebMvcTest.java:228 | getOrderShouldReturnOrderPayload | GET /orders/{id} maps order | FR-8, FR-6 (data) |
| JV-18 | api-webmvc | JB/api/OrderControllerWebMvcTest.java:257 | cancelOrderShouldReturnCancelledStatus | POST cancel returns 200 and CANCELLED | UF 10 |
| JV-19 | api-webmvc | JB/api/OrderControllerWebMvcTest.java:285 | reorderOrderShouldReturnBasketWithLines | POST reorder returns basket lines | UF 11 |
| JV-20 | integration | JB/api/OrderFlowIntegrationTest.java:40 | shouldAddItemAndPlaceCodOrder | Real services: add p-1001 x2 then place; 201, PLACED_COD, COD (principal `u-1`) | FR-4, FR-5.4, FR-8, UF 3 |
| JV-21 | integration | JB/api/OrderFlowIntegrationTest.java:75 | previewAndPlaceWithPromoCodeShouldReduceTotal | SAVE10 on 2 x 24.99: discount 5.00, fee 5.00, total 49.98 for preview and place | UF 7 |
| JV-22 | integration | JB/api/OrderFlowIntegrationTest.java:134 | previewCheckoutShouldIncludeDeliveryFeeForKnownCity | Austin fee 5.00, total 54.98 | UF 8 |
| JV-23 | integration | JB/api/OrderFlowIntegrationTest.java:170 | shouldCreateListAndPlaceOrderUsingSavedAddress | Create and list address, place with `addressId` | UF 9 |
| JV-24 | integration | JB/api/OrderFlowIntegrationTest.java:229 | previewBelowMinimumShouldReturnBadRequest | p-1040 (16.99) + Austin fee gives 400 "Order total is below the minimum of 25.00" | UF 12, NFR-3 |
| JV-25 | integration | JB/api/OrderFlowIntegrationTest.java:263 | placeAboveMinimumShouldSucceed | p-1001 x1 + fee gives total 29.99 and 201 | UF 12 |
| JV-26 | integration | JB/api/OrderFlowIntegrationTest.java:298 | shouldUpdateBasketQuantity | Add p-1002, PATCH to 3, GET /basket shows 3 (principal `u-1`, shared with JV-20) | FR-4, FR-8, UF 2 |
| JV-27 | api-webmvc | JB/api/ProductControllerWebMvcTest.java:37 | listProductsShouldReturnFilteredBodyForKnownCategory | GET /products?category=Gaming mapping (service mocked) | UF 5, FR-8 (list, filtered only) |
| JV-28 | api-webmvc | JB/api/ProductControllerWebMvcTest.java:54 | listFeaturedProductsShouldReturnNonEmptyPayload | GET /products/featured returns 2 mocked items | FR-1, UF 1 |
| JV-29 | api-webmvc | JB/api/WishlistControllerWebMvcTest.java:44 | wishlistCrudHappyPathShouldSucceed | POST, GET and DELETE wishlist mapping (3 calls in one test) | UF 14 |
| JV-30 | integration (tagged `unit`) | JB/EcommerceApplicationTests.java:12 | contextLoads | Context starts; no assertion | none (smoke) |
| JV-31 | unit | JB/service/AddressServiceTest.java:25 | createShouldPersistAddressForUser | Create then get | UF 9 |
| JV-32 | unit | JB/service/AddressServiceTest.java:44 | listShouldReturnAddressesForUser | List for user; other user sees empty | UF 9, FR-7.5 (scoping, addresses) |
| JV-33 | unit | JB/service/BasketServiceTest.java:34 | addItemShouldAcceptQuantityWithinStockLimit | Add exactly DEFAULT_AVAILABLE_STOCK (10) accepted | UF 6, FR-4 |
| JV-34 | unit | JB/service/BasketServiceTest.java:48 | addItemShouldMergeQuantityForSameProduct | Merge quantities | FR-4 |
| JV-35 | unit | JB/service/BasketServiceTest.java:63 | calculateSubtotalShouldReturnSumOfLineTotals | Subtotal 128.98 | FR-4 |
| JV-36 | unit | JB/service/BasketServiceTest.java:76 | updateItemQuantityShouldChangeExistingItemQuantity | Update quantity and total | FR-4 |
| JV-37 | unit | JB/service/BasketServiceTest.java:88 | updateItemQuantityShouldThrowWhenItemDoesNotExist | NotFound with message | FR-4, NFR-3 |
| JV-38 | unit | JB/service/BasketServiceTest.java:95 | removeItemShouldDeleteExistingItem | Remove | FR-4 |
| JV-39 | unit | JB/service/BasketServiceTest.java:107 | removeItemShouldThrowWhenItemDoesNotExist | NotFound with message | FR-4, NFR-3 |
| JV-40 | unit | JB/service/BasketServiceTest.java:114 | addItemShouldThrowWhenProductIsOutOfStock | OOS add gives 400-type exception "Product is out of stock: ..." | UF 6, FR-3 (stock), NFR-3 |
| JV-41 | unit | JB/service/BasketServiceTest.java:124 | ensureNotEmptyShouldThrowWhenBasketIsEmpty | "Basket is empty" | FR-5, NFR-3 |
| JV-42 | unit | JB/service/BasketServiceTest.java:131 | clearShouldRemoveAllItems | Clear and subtotal 0 | FR-5.4 (basket cleared, service level) |
| JV-43 | unit | JB/service/OrderServiceTest.java:46 | previewOrderShouldReturnSnapshotWithPreviewIdAndCodPayment | Preview shape, COD, fee 5.00, total 54.98 | FR-5.3, UF 8 |
| JV-44 | unit | JB/service/OrderServiceTest.java:67 | placeOrderShouldSucceedWhenAllLinesInStock | Place: PLACED_COD, COD, basket `clear()` verified, order retrievable | FR-5.4, FR-8, UF 6 (happy only) |
| JV-45 | unit | JB/service/OrderServiceTest.java:90 | previewOrderShouldApplyValidPercentOffPromo | SAVE10 gives 5.00 discount | UF 7 |
| JV-46 | unit | JB/service/OrderServiceTest.java:105 | previewOrderShouldApplyKnownCityDeliveryFee | Austin fee 5.00 and total 54.98 (duplicates JV-43 assertions) | UF 8 |
| JV-47 | unit | JB/service/OrderServiceTest.java:119 | getOrderShouldThrowWhenOrderDoesNotExist | NotFound | FR-8, NFR-3 |
| JV-48 | unit | JB/service/OrderServiceTest.java:126 | cancelOrderShouldChangePlacedCodToCancelled | PLACED_COD to CANCELLED | UF 10 |
| JV-49 | unit | JB/service/OrderServiceTest.java:141 | previewOrderShouldRejectWhenTotalBelowMinimum | p-1040 16.99 + fee below minimum 25.00 | UF 12, NFR-3 |
| JV-50 | unit | JB/service/OrderServiceTest.java:153 | placeOrderShouldAllowWhenTotalAtOrAboveMinimum | 24.99 + 5.00 = 29.99 allowed (above, not "at") | UF 12 |
| JV-51 | unit | JB/service/OrderServiceTest.java:167 | reorderShouldAddAllInStockLinesToBasket | Reorder adds all lines (mocked basket) | UF 11 |
| JV-52 | unit | JB/service/ProductServiceTest.java:68 | getProductByIdShouldReturnProductWhenProductExists | Get by id | FR-3, FR-8 |
| JV-53 | unit | JB/service/ProductServiceTest.java:75 | getProductByIdShouldThrowNotFoundExceptionWhenProductDoesNotExist | NotFound | FR-3, NFR-3 |
| JV-54 | unit | JB/service/ProductServiceTest.java:82 | listProductsShouldReturnSortedFirstPage | 12 items sorted by id | FR-2 |
| JV-55 | unit | JB/service/ProductServiceTest.java:92 | listProductsShouldReturnSecondPage | Page 2 | FR-2 (pagination, service) |
| JV-56 | unit | JB/service/ProductServiceTest.java:100 | listProductsShouldReturnEmptyListWhenPageIsOutOfBounds | Out-of-range page is empty | FR-2 |
| JV-57 | unit | JB/service/ProductServiceTest.java:106 | listProductsShouldFallbackToFirstPageWhenPageIsNegative | Negative page gives page 0 | FR-2 |
| JV-58 | unit | JB/service/ProductServiceTest.java:115 | listProductsShouldFallbackToDefaultPageSizeWhenRequestedSizeIsLessThanTen | size<5 gives 5 (name says "ten"; see TST-D28) | FR-2 |
| JV-59 | unit | JB/service/ProductServiceTest.java:125 | listProductsShouldReturnFilteredItemsWhenSearchMatchesName | Search by name (synthetic data) | FR-2 (search; not a written FR) |
| JV-60 | unit | JB/service/ProductServiceTest.java:134 | listProductsShouldBeCaseInsensitiveWhenSearching | Case-insensitive search | none (search is not in any FR) |
| JV-61 | unit | JB/service/ProductServiceTest.java:143 | listProductsShouldFilterOnDescription | Search matches description | none |
| JV-62 | unit | JB/service/ProductServiceTest.java:151 | listProductsShouldFilterOnCategory | Search matches category text | none |
| JV-63 | unit | JB/service/ProductServiceTest.java:159 | listProductsShouldReturnEmptyListWhenSearchMatchesNothing | No match gives empty | none |
| JV-64 | unit | JB/service/ProductServiceTest.java:165 | listProductsShouldFilterByKnownCategoryWithPagination | Category filter with paging | UF 5 |
| JV-65 | unit | JB/service/ProductServiceTest.java:190 | listFeaturedShouldReturnOnlyFeaturedProducts | Featured only, sorted by id | FR-1, UF 1 |
| JV-66 | unit | JB/service/WishlistServiceTest.java:32 | addListRemoveShouldManageUserWishlist | Add, list, remove; other user empty | UF 14, FR-7.5 (scoping, wishlist) |
| JV-67 | api-webmvc (standalone) | JB/web/GlobalExceptionHandlerWebMvcTest.java:32 | shouldMapNotFoundExceptionTo404 | Handler maps NotFound to 404 `{message}` (synthetic controller) | NFR-3 |
| JV-68 | api-webmvc (standalone) | JB/web/GlobalExceptionHandlerWebMvcTest.java:39 | shouldMapBadRequestExceptionTo400 | Handler maps BadRequest to 400 | NFR-3 |
| JV-69 | api-webmvc (standalone) | JB/web/GlobalExceptionHandlerWebMvcTest.java:46 | shouldMapConstraintViolationTo400 | ConstraintViolation to 400 | NFR-3, NFR-5 |
| JV-70 | api-webmvc (standalone) | JB/web/GlobalExceptionHandlerWebMvcTest.java:53 | shouldMapMethodArgumentNotValidTo400WithFieldNames | `@Valid` failure gives 400 naming the fields | NFR-3, NFR-5, FR-5.1 (mechanism only) |

---

## 2. Coverage matrix

Legend: layers E = e2e, A = api-webmvc, I = integration, U = unit. "UNCOVERED" = no test at any layer. "gap" = part of the requirement not asserted. [intentional] = documented in `incremental-changes.md` as a deliberate gap.

### 2.1 Functional requirements

| Req | Tests | Layers | Status and gaps |
|---|---|---|---|
| FR-1 Home (title, welcome, >=4 featured, nav to list and basket) | PW-05, PW-06, JV-28, JV-65 | E, A, U | Covered. PW-05/06 assert exactly 8, not >=4 (TST-D24). Nav "to basket" only checked as a signed-out redirect. |
| FR-2 Product list (default 8, pagination controls, card fields, details link, add from list) | PW-08, PW-09, PW-10, JV-54..58 | E, U | PARTIAL. UNCOVERED: pagination controls (Next/Previous disabled state, page label), default page size 8 (backend default is 10, `ProductController.java:34`; UI uses 8, `ProductListPage.tsx:7`). Card image/name/price covered. API paging contract not tested (controller test only does category). |
| FR-3 Product details | PW-08 (stock status), PW-11, JV-52, JV-53 | E, U | PARTIAL. Name, description, price and image on the details page are never asserted; only the heading and stock text. Quantity selection and add are covered. |
| FR-4 Basket (view, +/-/remove, subtotal, count) | PW-10, PW-11, PW-12, JV-09..12, JV-26, JV-34..39 | E, A, I, U | Covered functionally. Gap: subtotal and item-count VALUES never asserted in e2e (only that the labels exist). +/- are done via the number input, not buttons. |
| FR-5 Checkout flow (start from basket, steps) | PW-15, JV-20, JV-41 | E, I, U | Covered via one merged e2e test. UI shows "Step 1 of 3" while FR-5 lists 4 steps (TST-D26). |
| FR-5.1 Shipping info and validation | PW-15 (empty-form submit blocked by HTML `required`), JV-70 (mechanism) | E, A(synthetic) | PARTIAL. UNCOVERED: each required field individually; server-side shipping validation (TC-27: blank field gives 400); only browser-native validation is tested. |
| FR-5.2 COD only | PW-15 (text "Cash on Delivery (COD)"), JV-13/15/20 (`paymentMethod`) | E, A, I | PARTIAL. "Only one option" and "no external payment fields" are not asserted. |
| FR-5.3 Order review | PW-15 (`Payment:` and `Total:` labels), PW-22 ("Ship to"), JV-13, JV-43 | E, A, U | PARTIAL. Review items and quantities not asserted; shipping shown only in PW-22; label presence only, no values. |
| FR-5.4 Place order (PLACED_COD, basket cleared) | PW-15, PW-19, JV-15, JV-20, JV-42, JV-44 | E, A, I, U | PARTIAL. UI never asserts the status VALUE (`Status:` label only; PW-19 regex accepts any of three strings). Basket cleared is asserted in e2e and by a Mockito `verify(clear)`; no API test GETs the basket after placing. |
| FR-6 Confirmation (order ID, summary, COD message) | PW-15 | E | PARTIAL. Labels `Order ID:`, `Status:`, `Payment method:` only; no value, no summary, no COD message text. UF 4 "continue shopping" not tested. |
| FR-7.1 Separate auth service, in-memory store | JV-03 (contextLoads), JV-04..06 (use InMemoryUserStore implicitly) | I, U | Structural only; no test asserts deployment separation (compose) or store semantics. |
| FR-7.2 Sign up (email+password required, duplicate rejected) | PW-01, PW-02, PW-04, JV-01, JV-02, JV-04, JV-05 | E, A, I, U | PARTIAL. Duplicate rejection only at e2e (no 409 test at unit/API). Missing email/password (400) not tested at unit/API. |
| FR-7.3 Sign in, JWT issued, verify API | PW-01, JV-01 | E, I | PARTIAL. UNCOVERED: wrong password / unknown user, `POST /auth/verify` (AuthController.java:52), JWT content. `AuthService.signIn` has no unit test. |
| FR-7.4 JWT session, id claim, cookie, Bearer header | PW-01, all backend WebMvc tests send `Authorization: Bearer test` | E, A | PARTIAL. Cookie storage never asserted; Bearer header never verified end-to-end (AuthClient is mocked everywhere; `JwtService` has no test). |
| FR-7.5 Authorization rules (signed-in only, redirect, user-scoped basket and orders) | PW-05 (basket redirect), PW-09, PW-17, PW-18; JV-32, JV-66 | E, U | PARTIAL. UNCOVERED at API/unit: 401 for missing/invalid token on basket/orders (backend `AuthInterceptor` and `AuthClient` have zero tests); basket scoping between users; order scoping (other user's `GET /orders/{id}`). PW-17 basket half is vacuous (TST-D36). |
| FR-8 Backend APIs | List products: JV-27 (category only). Product detail: none. Basket read/update: JV-09..12, JV-26. Create order: JV-15, JV-20. Order by id: JV-17. List orders: none | A, I | PARTIAL. UNCOVERED at API layer: plain `GET /products`, `GET /products/{id}`, `GET /orders` (only reachable indirectly from PW-16). |
| FR-9 Account page (email, orders list) | PW-16 (also PW-23, PW-24, PW-17) | E | Covered. |
| FR-10 Platform parity (web = mobile) | none | none | UNCOVERED. Mobile is explicitly out of scope in `e2e-test-plan.md`. TC-30 in `TC-from-REQ.md` has no implementation. |

### 2.2 User flows

| UF | Tests | Layers | Status and gaps |
|---|---|---|---|
| 1 Browse and discover | PW-05, PW-06, PW-08, JV-28, JV-65 | E, A, U | PARTIAL. Expected result lists "category, stock" on details; category not asserted. |
| 2 Add to basket and manage | PW-10, PW-11, PW-12, JV-09..12, JV-26, JV-33..39 | E, A, I, U | Covered; subtotal/count values not asserted (see FR-4). |
| 3 Checkout with COD | PW-15, PW-19, JV-13, JV-15, JV-20, JV-43, JV-44 | E, A, I, U | Covered. |
| 4 Order confirmation | PW-15 | E | PARTIAL. No "continue shopping", no total on confirmation. |
| 5 Category filter | PW-13, JV-27, JV-64 | E, A, U | PARTIAL [intentional]. UNCOVERED: clear filter, search plus category, unknown category returns empty list. |
| 6 Stock-aware limits | PW-14 (weak), PW-19 (weak), JV-33, JV-40, JV-44; JV-10 only by name | E, U | PARTIAL [intentional]. UNCOVERED: add or PATCH over stock, merge overflow, place-order stock revalidation failure with basket not cleared (`OrderService.java:104`). |
| 7 Promo code | PW-20, JV-21, JV-45 | E, I, U | PARTIAL [intentional]. UNCOVERED: expired (EXPIRED10), min-subtotal (SAVE20MIN), fixed (FLAT5), invalid code. |
| 8 Delivery fee by city | PW-21, JV-13, JV-14, JV-22, JV-43, JV-46 | E, A, I, U | PARTIAL [intentional]. UNCOVERED: unknown city default 8.00, free delivery at >=150 (`DeliveryFeeService`), city change. |
| 9 Saved addresses | PW-22, JV-07, JV-08, JV-16, JV-23, JV-31, JV-32 | E, A, I, U | PARTIAL [intentional]. UNCOVERED: edit, delete, default handling, wrong-user. |
| 10 Cancel order | PW-23, JV-18, JV-48 | E, A, U | PARTIAL [intentional]. UNCOVERED: second cancel, outside 24h window, other user. |
| 11 Reorder | PW-24, JV-19, JV-51 | E, A, U | PARTIAL [intentional]. UNCOVERED: partial or all out-of-stock skip paths. |
| 12 Minimum order | JV-24, JV-25, JV-49, JV-50 | I, U | PARTIAL, no e2e by design. UNCOVERED: exact boundary (25.00), promo drops total below min. |
| 13 Change password | PW-03, PW-04, JV-01, JV-05, JV-06 | E, I, U | PARTIAL [intentional]. UNCOVERED: wrong current, weak or same-as-current password, `PasswordPolicy` branches, old password rejected. |
| 14 Wishlist | PW-07, JV-29, JV-66 | E, A, U | PARTIAL [intentional]. UNCOVERED: duplicate add, OOS rule, move-to-basket (`WishlistService.java:46`). |

### 2.3 Non-functional requirements

| NFR | Tests | Status |
|---|---|---|
| NFR-1 Technology | n/a | Not testable by these suites. |
| NFR-2 Performance (list <500 ms, basket UI <300 ms) | none | UNCOVERED (TC-28 and TC-29 exist only as text in `TC-from-REQ.md`). |
| NFR-3 Reliability (clear errors, transactional order) | JV-24, JV-37, JV-39..41, JV-47, JV-49, JV-53, JV-67..70 | PARTIAL. Clear-error mapping covered; transactional order creation UNCOVERED. |
| NFR-4 Usability (errors near fields) | PW-15 (HTML `required` only) | PARTIAL / weak. No test that a validation message appears near a field. |
| NFR-5 Security (validation, CORS, secrets, JWT, OPTIONS preflight) | JV-69, JV-70 (validation mechanism) | PARTIAL. UNCOVERED: CORS config, OPTIONS preflight without auth to protected endpoints, secrets from env, 401 behaviour. |
| NFR-6 Maintainability (tests for basket/order, auth happy and unauthorized, API docs) | Basket JV-33..42, order JV-43..51, auth happy JV-01..06 | PARTIAL. Unauthorized-access tests UNCOVERED; OpenAPI/API-doc existence not verified (`DOCS/api-reference.md` is hand-written). |
| NFR-7 Observability (structured logging for basket, checkout, order) | none | UNCOVERED. |
| NFR-8 Deployability (setup docs, independent services) | none (e2e global-setup brings up a compose stack but asserts nothing about it) | UNCOVERED. |

Totals: wholly UNCOVERED requirement items = 4 (FR-10, NFR-2, NFR-7, NFR-8). PARTIAL = 30 (14 FR items, 4 NFR items, 12 user flows). Fully adequate: FR-1, FR-5 (structure), FR-9, UF 2, UF 3. Of the 12 partial user flows, 10 (UF 5..14) are intentional Drill4J gaps.

---

## 3. Quality problems in tests (file:line evidence)

**Flaky / reads before async render**
- PW-13 (C1), `PW/products-and-basket.spec.ts:96-102`: after clicking "Gaming" the test waits only for `cards.first()` to be visible. The old (unfiltered) list is still on screen, so `cards.count()` is read as 8 and then `nth(i)` is checked against a list that has re-rendered to 4. The stale artifact `automation/e2e/test-results/products-and-basket-Produc-05ad8-.../error-context.md` shows 4 Gaming cards at failure time. Fix: assert `toHaveCount(4)` or wait for the filtered response.
- PW-14 (C2), `PW/products-and-basket.spec.ts:111-114`: `if (await qty.count())` is evaluated right after clicking Details, before the details page has rendered. The quantity fill can silently be skipped, so the test can pass without testing quantity. It also never asserts quantity, stock or an error path, so it does not verify "within stock". A failure artifact exists (`...776cb--stock-from-product-details-default/error-context.md`: details page, quantity still 1, Basket (0)). The exact failing line is not confirmed.
- `PW/helpers.ts:57-63` `addFirstProductToBasketFromList` clicks Add to basket and does not wait for the POST or the `Basket (n)` counter. The next step (`openBasket`) matches `Basket (\d+)` for any n, so the basket page can load before the item is stored (PW-10 `.list-row` count 1, PW-12, all `placeOrderViaUi` users).
- `PW/helpers.ts:35-39` `signOutViaHeader` uses `isVisible()` (no waiting) and silently skips the click when the header has not rendered yet.
- PW-07, `PW/wishlist.spec.ts:16-17`: `innerText()` of the h1 is read immediately after navigation (guarded only by a `toBeVisible` on the same locator, which is acceptable but the heading may be a loading placeholder).

**Weak assertions**
- PW-19 (C3), `PW/checkout-account-and-protection.spec.ts:156`: `/PLACED_COD|Cash on Delivery|CASH_ON_DELIVERY/i` passes if any one of the three appears (the payment method alone satisfies it). It does not verify status `PLACED_COD`.
- PW-15 `:84-87`: `Order ID:`, `Status:`, `Payment method:` labels only. No order id value, no COD message, no total. `:75-76` `Payment:` and `Total:` label presence only.
- PW-10 `:48-49`: `Items:` and `Subtotal:` presence, no values. PW-12 `:76-85` fills an input and only asserts the input's own value; it never checks subtotal or count (plan E2E-008 requires totals to update on each action).
- PW-02 `:28`: only `p.error` visible; the error text is not checked. PW-08 `:27`: `getByRole('heading').first()` does not check that the opened product matches the clicked card.
- PW-17 (E2E-015) `:123-129`: User A's order placement already emptied A's basket, so "B's basket is empty" is trivially true. It does not prove basket scoping (FR-7.5). The orders half (`:133`) is valid.
- JV-14 vs JV-13 (`JB/api/OrderControllerWebMvcTest.java:54` and `:98`): identical request and expectations; the "known city" test only checks a value its own mock returns. `OrderControllerWebMvcTest` asserts values from `Order` objects it constructs itself (fee 5.00, totals), so those tests check JSON mapping and verify calls, not business logic. The same holds for JV-10 (`BasketControllerWebMvcTest.java:66`): named "WithinStockLimit" but `BasketService` is mocked, so no stock rule is exercised.
- JV-03, JV-30 (`contextLoads`): no assertions.
- JV-50 (`OrderServiceTest.java:153`): name says "AtOrAbove" minimum but the value is 29.99 (above). The 25.00 boundary is never tested.

**Ordering dependence / shared state**
- `JB/api/OrderFlowIntegrationTest.java:40` (`shouldAddItemAndPlaceCodOrder`, asserts `totalItems == 2` after a single add) and `:298` (`shouldUpdateBasketQuantity`) both use principal `u-1` in one shared Spring context with singleton in-memory services. If `:298` runs first, `u-1` keeps p-1002 x3 and `:40` then sees totalItems 5 and fails. It only passes because of the JUnit method order (it is deterministic but implementation-defined). Other tests in the class use unique user ids; these two should too.
- `JA/api/AuthChangePasswordIntegrationTest.java` uses the fixed email `c10-api@example.com` in a shared context; a second test using the same email would collide.
- The e2e plan says "tests independent". The e2e tests are independent (unique users via `createUniqueUser`, `helpers.ts:7-14`), but `createUniqueUser` uses `Date.now()` plus `workerIndex`, and PW-17 calls it twice in one test. This is collision-prone only if two calls land in the same millisecond (unlikely, since a full order flow sits between them).

**Duplicates**
- PW-06 (C13) repeats the PW-05 featured assertions (`home-navigation.spec.ts:14-17` vs `:32-35`).
- PW-04 (C11) is the `signUp` helper (`helpers.ts:16-23`) already asserted by every test and by PW-01.
- JV-04 and JV-05 (`AuthServiceTest.java:27` and `:36`) have identical assertions.
- JV-13/JV-14; JV-43/JV-46 (`OrderServiceTest.java:46` and `:105`, both 5.00 and 54.98); JV-22 duplicates both at integration level.
- PW-19 (C3) is `placeOrderViaUi` again (same path as PW-16, PW-23, PW-24).

**Test names / IDs do not match the e2e-test-plan**
- Plan scenarios E2E-001..016 exist. In code E2E-001..008 and 014..016 match by number. E2E-009, 010, 011, 012 and 013 are merged into one test titled `E2E-009..013` (`PW/checkout-account-and-protection.spec.ts:44`). The merged test hides five requirements (FR-5, FR-5.1, FR-5.2, FR-5.3, FR-5.4/FR-6). One failure early in the test masks later ones, and reports/Drill4J attribution cannot be done per scenario.
- Ten tests use `Cn` (C1-C8, C10-C13; no C9 e2e) taken from `incremental-changes.md`, which have no scenario in `e2e-test-plan.md`. IDs come from three schemes: `E2E-0xx`, `Cn`, and none (all Java). The older `TC-01..TC-30` in `DOCS/TC-from-REQ.md` are not referenced by any test.
- No test carries machine-readable metadata (annotation or tag) with a requirement or TMS id; only the title prefix. For the planned TMS/Drill4J trace this must be added.

**Hard-coded data versus seed (`backend/src/main/resources/products.json`, 39 products)**
- Home count: `toHaveCount(8)` (`home-navigation.spec.ts:17`, `:34`) equals the number of `featured:true` seed products today (p-1001..1005, 1007, 1008, 1009). Note that p-1006 does not exist in the seed, and one featured product (p-1009 "Dual-Band Wi-Fi 6 Router") is out of stock. A seed edit breaks the test; FR-1 and the plan only require >=4.
- "First card" = p-1001 Wireless Mouse $24.99 (sorted by id, `ProductService.listProducts`). Every basket/checkout e2e test depends on this. The minimum order amount is 25.00 (`MinOrderService`), and 24.99 alone is below it; the order passes only because the delivery fee is added (Austin 5.00, unknown city 8.00). Tests in `placeOrderViaUi` use city "Testville" (default fee 8.00). With SAVE10 (-2.50) plus Austin 5.00 the total is 27.49, which clears the minimum by 2.49. Changing the min, fee or first product breaks nearly all e2e tests. The coupling is not documented.
- C5 hard-codes `$5.00` for Austin (matches `DeliveryFeeService.AUSTIN_FEE`). C4 hard-codes `SAVE10` (exists, 10%). C1 hard-codes category `Gaming` (exists in seed, 4 products, and in the UI chip list `ProductListPage.tsx:9-17`). All currently consistent.
- JV-21/JV-22: 2 x 24.99 = 49.98, SAVE10 discount 5.00, fee 5.00, so total 49.98 equals the pre-discount subtotal by coincidence; easy to misread, and any rule change makes the intent unclear. JV-24 relies on p-1040 = 16.99 (matches seed).
- `ProductServiceTest` never loads the real `products.json` (it mocks `ObjectMapper` and `ResourceLoader`, `:12-22`, and uses synthetic "Product N" data). Its expected-value helper `getProductsSubListFiltered` (`:176-190`) re-implements the production filter/sort/skip/limit, which makes the assertions tautological. The real seed is exercised only by `contextLoads` and e2e.

**Tagging / layering**
- `AuthApplicationTests` and `EcommerceApplicationTests` are `@SpringBootTest` but tagged `unit`; `gradle unitTest` therefore boots the full context. `OrderFlowIntegrationTest` and `AuthChangePasswordIntegrationTest` are integration tests tagged `api`. `GlobalExceptionHandlerWebMvcTest` is tagged `api` but tests a synthetic controller, not any real endpoint. The layer column in section 1 uses actual behaviour, not the tag.
- No backend test exercises `AuthInterceptor`/`AuthClient`. Every API test mocks `AuthClient.verify`, so the 401/403 path and the real auth-to-backend link are untested (relevant for FR-7.5 and NFR-5).

---

## 4. Drift items

Kind: T1 = requirement with no test at its natural layer; T2 = test with no requirement; T3 = test inconsistent with app or docs; T4 = test quality/flakiness. Severity: H/M/L. [I] = intentional gap per `incremental-changes.md`.

| Id | Kind | Sev | Finding | Evidence | Recommended resolution |
|---|---|---|---|---|---|
| TST-D01 | T1 | H | FR-2 pagination controls and default page size untested at any layer | `ProductListPage.tsx:7,73-127`; no e2e step | Add e2e: Prev disabled on page 1, Next disabled on last page, page label; add API paging contract test. See also TST-D28 |
| TST-D02 | T1 | H | FR-8: `GET /products`, `GET /products/{id}`, `GET /orders` have no API test | `ProductControllerWebMvcTest` has only category + featured; `OrderController.java:91` | Add WebMvc tests (200, 404 for unknown id, list for signed-in user only) |
| TST-D03 | T1 | H | FR-7.5/NFR-5/NFR-6: no unauthorized-access (401) test; backend `AuthInterceptor` and `AuthClient` untested; all WebMvc tests mock `AuthClient` | `JB/api/*` `@MockBean AuthClient` | Add API tests without token and with invalid token for basket, orders, addresses, wishlist; add OPTIONS preflight test (NFR-5) |
| TST-D04 | T1 | H | FR-7.2/7.3 negative paths only at e2e or absent: duplicate email 409, blank email/password 400, wrong password, `POST /auth/verify`, JWT claims | `AuthServiceTest` has 3 happy tests; `AuthController.java:52` | Add auth unit and WebMvc tests for each branch (`AuthService.java:26-83` has 10 throw sites) |
| TST-D05 | T1 | M | FR-5.1 server-side shipping validation (TC-27) not tested; e2e only relies on HTML `required` | `PW/checkout...:57-59`; JV-70 uses a synthetic request | Add API test: blank each field gives 400 with field names; add e2e per-field |
| TST-D06 | T1 | M | FR-7.5 user-scoping not tested at API/unit for basket and orders; PW-17 basket half is vacuous | `BasketServiceTest` single user; `OrderServiceTest.getOrder` ignores other user | Add unit and API tests (user B cannot read A's order, gets 404); fix PW-17 to leave an item in A's basket |
| TST-D07 | T1 | M | FR-3 details fields (name, description, price, image) and category on details (UF 1) not asserted | `PW-08/11` check heading and stock only | Strengthen PW-08/PW-11 or add a dedicated details test (E2E-007 plan lists all fields) |
| TST-D08 | T1 | M | FR-5.2/5.3/5.4/6 content assertions missing: single COD option, review items/quantities/shipping, status value PLACED_COD, order summary and COD message, total on confirmation | `PW/checkout...:70,75-76,85-87,156` | Split E2E-009..013; assert values (see TST-D26) |
| TST-D09 | T1 | M | FR-4: subtotal and count values never asserted; plan E2E-008 expects +/- controls and totals | `PW-10 :48-49`, `PW-12 :76-85` | Assert numeric subtotal/count after each action; confirm whether UI has +/- buttons or only a number input and align plan or test |
| TST-D10 | T1 | L | FR-10 platform parity: no test; mobile is out of e2e scope | `e2e-test-plan.md` scope | Either add to manual-qa/mobile scope or mark FR-10 "not automated here" |
| TST-D11 | T1 | M | NFR-2 performance, NFR-3 transactional order creation, NFR-5 CORS/secrets, NFR-7 logging, NFR-8 setup: no tests | none | Decide per NFR: add a timing assertion (API list <500 ms), a CORS integration test, a log-capture test; or mark non-automatable in `non-functional-requirements.md` |
| TST-D12 | T1 [I] | M | UF 5 gaps: clear filter, search plus category, unknown category returns empty | incremental-changes C1 | Keep as known gap or add tests (unit trivial; one e2e) |
| TST-D13 | T1 [I] | H | UF 6 gaps: over-stock add or PATCH, merge overflow, place-order stock revalidation failure with basket not cleared | `BasketService.java:38`, `OrderService.java:104` | Add; this is user-flow "Expected result" behaviour with no test, and the stock rule is the most business-critical negative path |
| TST-D14 | T1 [I] | M | UF 7 gaps: invalid, expired, below-min-subtotal, fixed promo codes | `PromoService.java` rules EXPIRED10, SAVE20MIN, FLAT5 | Add unit tests (cheap) plus one API 400 test |
| TST-D15 | T1 [I] | M | UF 8 gaps: unknown city default fee 8.00, free delivery >=150 | `DeliveryFeeService.java:11-16` | Add unit tests |
| TST-D16 | T1 [I] | M | UF 9 gaps: edit, delete, default handling, wrong-user | `AddressController.java:61` delete has no test | Add API and unit tests |
| TST-D17 | T1 [I] | M | UF 10 gaps: second cancel, outside 24h window, other user | `OrderService.java:31` | Add unit tests using the `Clock` constructor (`OrderService.java:~50`) |
| TST-D18 | T1 [I] | M | UF 11 gaps: partial and all out-of-stock reorder | `OrderService.java:160-175` | Add unit tests |
| TST-D19 | T1 [I] | M | UF 12 gaps: boundary exactly 25.00; promo dropping below min | `MinOrderService.java:10` | Add boundary unit tests (also fix JV-50 name, TST-D30) |
| TST-D20 | T1 [I] | M | UF 13 gaps: wrong current password, weak/same password, `PasswordPolicy` branches, old password rejected | `PasswordPolicy.java`, `AuthService.java:68-83` | Add unit and API tests (policy has 5 rules and none is tested) |
| TST-D21 | T1 [I] | M | UF 14 gaps: duplicate add, OOS add, move-to-basket (happy and failure) | `WishlistService.java:28,46` | Add tests; decide the OOS rule in the requirements first |
| TST-D22 | T1 | L | UF 4: "continue shopping" and total on confirmation not tested | `OrderSuccessPage.tsx` | Add to the split E2E-013 |
| TST-D23 | T2 | M | Features C1..C13 (category filter, stock limits, promo, fee, addresses, cancel, reorder, min order, password change, stricter signup, wishlist, featured) have e2e/API/unit tests but no FR-x. Requirements exist only as user flows 5-14 and `incremental-changes.md`; `e2e-test-plan.md` has no scenarios for them | tests PW-03,04,06,07,13,14,19..24 | Add FR-11..FR-23 (or an FR-11 "extended shopping features" group with sub-ids) so the tests map to written requirements; add plan scenarios or map `Cn` to FR ids |
| TST-D24 | T3 | M | PW-05 and PW-06 assert exactly 8 featured cards; FR-1 and plan say >=4. Passes only because the seed has 8 featured items (one of them out of stock) | `home-navigation.spec.ts:17,34`; `products.json` | Change to `>= 4`, or document 8 as the seed contract and make seed a test fixture |
| TST-D25 | T3 | M | PW-12 (E2E-008) does not follow the plan (click Increase/Decrease/Remove, verify totals) | `e2e-test-plan.md:125-137` vs `PW:76-85` | Align test and plan with the real UI (number input); assert totals |
| TST-D26 | T3 | M | E2E-009..013 merged into one test; UI has 3 steps ("Step 1 of 3") while FR-5 and the plan describe 4 | `checkout...:44,53`; `functional-requirements.md:44-48` | Split into five tests; reword FR-5 or the plan so "Place order" is not a separate step |
| TST-D27 | T3 | H | `DOCS/TC-from-REQ.md` is stale: its FR numbers are old (it says FR-7 = API and FR-8 = parity, but FR-8 is now the API and FR-10 is parity), it says authentication is "not covered in FR list" although FR-7 exists, TC-01..30 map to no test and no TMS id, and it is silent on FR-9 and user flows 5-14 | `TC-from-REQ.md:41-52,60` | Regenerate the gardened TC set from current requirements; do not reuse these ids |
| TST-D28 | T3 | M | Page size mismatch: FR-2 default 8, UI 8 (`ProductListPage.tsx:7`), backend controller default 10 (`ProductController.java:34`), service minimum 5 (`ProductService.java:22`). `ProductServiceTest:115` name says "LessThanTen" but tests the minimum of 5 | files cited | Decide the contract (API default 8?); fix name; add test |
| TST-D29 | T3 | L | Three ID schemes (`E2E-0xx`, `Cn`, none; plus `TC-xx` docs) and no machine-readable requirement/spec id in tests | all specs | Define one scheme, add a TMS spec id annotation to every Playwright test and a tag/Display name to Java tests |
| TST-D30 | T3 | L | JV-50 name says "AtOrAbove" but only tests above; boundary absent | `OrderServiceTest.java:153` | Add an exact 25.00 case or rename |
| TST-D31 | T3 | M | `@SpringBootTest` classes tagged `unit` (JV-03, JV-30) and integration classes tagged `api`; `GlobalExceptionHandlerWebMvcTest` tagged `api` but standalone | files cited | Retag (`integration`) so `unitTest` and `apiTest` give the right layer metrics for the Drill4J/RP report |
| TST-D32 | T2 | L | JV-03/JV-30 `contextLoads` cover no requirement; search tests JV-59..63 cover search behaviour that no FR states | `ProductServiceTest:125-163` | Keep contextLoads as smoke; add a search requirement (FR-2) or drop JV-60..63 |
| TST-D33 | T4 | H | PW-13 (C1) race: count read before filtered re-render; confirmed by stale failure artifact (4 Gaming cards visible, loop over 8) | `products-and-basket.spec.ts:96-102` | Assert `toHaveCount(4)` (Gaming has 4 seed products) or wait for the products response |
| TST-D34 | T4 | H | PW-14 (C2) conditional `if (await qty.count())` before render; asserts nothing about quantity or stock; failure artifact exists | `products-and-basket.spec.ts:111-117` | Remove the conditional, wait for details, assert quantity and basket quantity, add the over-stock error case |
| TST-D35 | T4 | M | `addFirstProductToBasketFromList` does not await the add-to-basket request | `helpers.ts:57-63` | `waitForResponse` for POST /basket/items, or assert the `Basket (1)` link |
| TST-D36 | T4 | M | PW-17 basket-scoping half vacuous (A's basket cleared by order) | `checkout...:112-134` | Leave an item in A's basket before sign-out |
| TST-D37 | T4 | M | PW-19 (C3) regex accepts any of 3 strings; PW-15 asserts labels not values | `checkout...:156,85-87` | Assert `PLACED_COD` and "Cash on Delivery" separately |
| TST-D38 | T4 | M | OrderFlowIntegrationTest shared principal `u-1` in two tests with in-memory state (order dependence); fixed email in auth integration test | `OrderFlowIntegrationTest.java:40,298` | Use a unique principal per test or reset services with `@DirtiesContext`/`@BeforeEach` |
| TST-D39 | T4 | L | Duplicate tests: JV-13/JV-14, JV-43/JV-46/JV-22, JV-04/JV-05, PW-05/PW-06, PW-04 vs helper | see section 3 | Delete or merge; or give each a distinct assertion |
| TST-D40 | T4 | M | WebMvc order tests with mocked service assert the mock's own totals (mapping only); JV-10 is named after stock logic that is mocked out | `OrderControllerWebMvcTest.java:54-136`, `BasketControllerWebMvcTest.java:66` | Rename to mapping tests; keep business-rule asserts in unit/integration tests |
| TST-D41 | T4 | M | `ProductServiceTest` never touches real `products.json`; its helper re-implements the production logic | `ProductServiceTest.java:12-22,176-190` | Add one test that loads the real seed (counts, featured = N, categories, prices) and hard-code the contract there instead of in e2e |
| TST-D42 | T3 | M | E2E tests silently depend on seed and rule coupling: first product p-1001 $24.99, minimum order 25.00, delivery fee 5.00/8.00, SAVE10, Gaming, 8 featured | `products.json`, `MinOrderService.java`, `DeliveryFeeService.java` | Document the data contract; assert seed invariants in one backend test (TST-D41); consider fixing the e2e product by id (`p-1001`) instead of "first card" |
| TST-D43 | T4 | L | `signOutViaHeader` uses non-waiting `isVisible()` | `helpers.ts:34-40` | Use `expect(signOut).toBeVisible()` first |
| TST-D44 | T4 | L | E2E-003 and E2E-004 weak: error text not asserted; opened product not compared with the clicked card | `auth.spec.ts:28`, `products-and-basket.spec.ts:25-28` | Assert the message ("already registered"), assert same name |

### Counts by kind
T1 = 22 (D01..D22; 10 of them intentional: D12..D21), T2 = 2 (D23, D32), T3 = 9 (D24..D31, D42), T4 = 11 (D33..D41, D43, D44). Total 44.

### Suggested priority for the clean baseline
1. Fix what makes the baseline unreliable: TST-D33, D34, D35, D38 (flaky or order-dependent), and D27 (stale TC doc) before regenerating cases.
2. Decide the data contract: D41/D42/D24/D28 (seed, page size, featured count).
3. Close or formally record: D03, D04, D02, D01, D13 (highest business risk), then the other [I] items as "known gaps" in the requirements so the Drill4J demo story stays honest.
4. Add per-test requirement/TMS ids: D29 and D23 (FR ids for C1..C13).
