# API drift analysis: backend (8080) + auth (8081) vs requirements/docs

Root: `example_app/` (paths below relative to it). Backend pkg `backend/src/main/java/com/example/ecommerce` = `B/`, auth pkg `auth/src/main/java/com/example/auth` = `A/`.
Real prefix is `/api/v1` on both services (B/api/*Controller `@RequestMapping`, A/api/AuthController.java:24).
Intentional gaps are documented in `docs/incremental-changes.md` (C1..C13, "Gap" columns) and in code comments (BasketService.java:38, OrderService.java:31, WishlistService.java:28/46, DeliveryFeeService.java:14). Drift items below flag them as drift anyway; resolution takes the demo purpose into account.

## 1. Endpoint inventory (as implemented)

Auth for backend = `AuthInterceptor` (B/auth/AuthInterceptor.java:18-42) on `/api/v1/basket/**, checkout/**, orders/**, addresses/**, wishlist/**` (B/web/WebConfig.java:35-41); calls auth `POST /auth/verify` per request. `/products/**` is public. OPTIONS skipped (AuthInterceptor.java:20).

Backend error body: `{"message": "..."}` (B/web/ApiErrorResponse.java:3). 400 (BadRequest, ConstraintViolation, MethodArgumentNotValid -> `"Validation failed for: <field names>"`), 404 NotFound, 401 Unauthorized (GlobalExceptionHandler.java:16-42).

### Backend
| Method path | Auth | Request (validation) | Success | Errors |
|---|---|---|---|---|
| GET /products | no | query `page`(def 0, neg->0), `size`(def 10, <5 silently ->5, no max), `search`, `category` (ProductController.java:32-40; ProductService.java:82-111) | 200 `ProductResponse[]` {id,name,description,price,imageUrl,category,inStock}; sorted by id; search over name/description/category, category exact case-insens. | non-int page/size -> Spring default 400 (not `{message}`) |
| GET /products/featured | no | - | 200 list of `featured` products sorted by id (8 of 39 in products.json) | - |
| GET /products/{id} | no | - | 200 ProductResponse | 404 `Product not found: id` |
| GET /basket | yes | - | 200 {items[{productId,productName,unitPrice,quantity,lineTotal}],totalItems,subtotal} | 401 |
| POST /basket/items | yes | {productId @NotBlank, quantity @Min(1)} (AddBasketItemRequest.java:7-8) | 201 basket; merges into existing qty | 400 out-of-stock / incoming qty > 10; 404 product; 400 validation |
| PATCH /basket/items/{pid} | yes | {quantity @Min(1)} | 200 basket | 404 item not in basket; 400 qty<1; NO stock check (BasketService.java:51-57) |
| DELETE /basket/items/{pid} | yes | - | 204 | 404 `Basket item not found` |
| POST /checkout/preview | yes | {shippingInfo?{fullName,phoneNumber,addressLine,city,postalCode all @NotBlank}, addressId?, promoCode?} (CheckoutPreviewRequest.java:6-8) | 200 {shippingInfo,items,totalAmount,paymentMethod="CASH_ON_DELIVERY",promoCode,discountAmount,deliveryFee} | 400 empty basket / neither addressId nor shippingInfo / invalid-expired-min promo / total < 25.00; 404 addressId |
| POST /orders | yes | same as preview (PlaceOrderRequest) | 201 {orderId(UUID),status="PLACED_COD",shippingInfo,items,totalAmount,paymentMethod,promoCode,discountAmount,deliveryFee}; clears basket | same 400s + `Product is out of stock` |
| GET /orders | yes | - | 200 list, insertion order (oldest first), includes CANCELLED | - |
| GET /orders/{id} | yes | - | 200 | 404 (also for another user's order) |
| POST /orders/{id}/cancel | yes | - | 200 order status CANCELLED | 400 not PLACED_COD (already cancelled) / >24h window; 404 |
| POST /orders/{id}/reorder | yes | - | 200 {items,totalItems,subtotal,skippedProductIds} (basket state after merge) | 400 all lines OOS; 404 |
| GET /addresses | yes | - | 200 list | - |
| POST /addresses | yes | {fullName,phoneNumber,addressLine,city,postalCode @NotBlank, isDefault?} | 201 {id,...,isDefault}; first address always default | 400 |
| DELETE /addresses/{id} | yes | - | 204; deleting default promotes arbitrary first remaining | 404 |
| GET /wishlist | yes | - | 200 [{productId?...}] see WishlistItemResponse | - |
| POST /wishlist/items | yes | {productId @NotBlank} | 201 item; duplicate is idempotent 201; OOS allowed | 404 product |
| DELETE /wishlist/items/{pid} | yes | - | 204 | 404 |

No endpoints: address update/set-default, wishlist move-to-basket (service method exists, WishlistService.java:48 but no controller), health/OpenAPI.

### Auth (`/api/v1/auth`, A/api/AuthController.java)
Error body `{"code","message"}` (A/web/ApiErrorResponse.java:3) - different shape from backend.
| Method path | Auth | Request | Success | Errors |
|---|---|---|---|---|
| POST /auth/signup (:34) | no | {email @NotBlank @Email, password @NotBlank} + PasswordPolicy (>=8, upper, lower, digit, special) | 201 {userId,email,token}; `Set-Cookie: access_token` (Path=/, 1 day, SameSite=Lax, not HttpOnly/Secure) | 400 VALIDATION_ERROR / BAD_REQUEST; 409 CONFLICT duplicate email (case/space-insensitive) |
| POST /auth/signin (:43) | no | {email,password} | 200 {userId,email,token} + cookie | 400 (NOT 401) `Invalid email or password` for unknown user and wrong password (AuthService.java:52-57) |
| POST /auth/verify (:52) | Bearer header | - | 200 {userId,email} | 401 missing header / not Bearer / bad / expired signature |
| POST /auth/change-password (:63) | Bearer | {currentPassword,newPassword @NotBlank} | 200 {"status":"ok"} | 401; 400 same-as-current, weak policy, wrong current |

JWT (JwtService.java:31-41): HS256, `sub`=email, claims `userId`,`email`, `iat`, `exp`=now+`AUTH_JWT_TTL_SECONDS` (def 86400). Secret `AUTH_JWT_SECRET` default literal in yml (auth application.yml:13); secrets <32 bytes are SHA-256 hashed (JwtService.java:60-70).
Users: in-memory ConcurrentHashMap keyed by lowercased email, BCrypt hashes (InMemoryUserStore.java:11, AuthService.java:16).

### Business rule constants (code)
- Stock: `inStock` boolean -> fixed ceiling 10 per add (Product.java:19,34-36). OOS products: p-1009, p-1030.
- Promo (PromoService.java:29-34): SAVE10 10%; EXPIRED10 (expired -> 400); SAVE20MIN 20% needs subtotal>=100.00; FLAT5 fixed 5.00 (capped at subtotal). Trim + case-insensitive. Percent rounded HALF_UP 2dp.
- Delivery fee (DeliveryFeeService.java:12-33): austin 5.00, dallas 6.50, houston 7.00, other/blank 8.00; 0.00 if (subtotal - discount) >= 150.00.
- Min order (MinOrderService.java:11-18): total (after discount + fee) must be >= 25.00.
- total = subtotal - discount + fee (OrderService.java:78-80,110-112).
- Cancel window 24h, strict `>` expires (OrderService.java:32,137-139).

## 2. Drift items

Kinds: A req not met / met differently; B undocumented behaviour; C doc contradicts code; D requirement too vague to test.

### A - requirement not met or met differently
- **API-D01 | A | NFR-7 | none in code (grep `Logger|log.` over backend/src/main and auth/src/main finds nothing)**: Backend has no logging at all, so no structured logs for basket updates, checkout attempts, order placement. Resolution: change code (add structured logging) - NFR is explicit and untestable otherwise; or if out of demo scope, relax requirement.
- **API-D02 | A | NFR-6 (OpenAPI) | backend/build.gradle:20-21, auth/build.gradle:26-28 (no springdoc dep)**: No OpenAPI/Swagger exists; only the hand-written `docs/api-reference.md`, which is itself stale. Resolution: change requirement to "OpenAPI or equivalent" satisfied only after doc is brought up to date (cheapest), or add springdoc.
- **API-D03 | A | NFR-3 (transactional order creation) | OrderService.java:100-129**: No `@Transactional`/locking; order is put in the map (:127) then basket cleared (:128); inner `LinkedHashMap`s are not thread-safe; in-memory store makes the requirement only trivially true single-threaded. Resolution: change requirement to state in-memory atomicity semantic (validation precedes any mutation) - testable as "failed place leaves basket intact and no order created".
- **API-D04 | A | user-flow 6 / FR-5.4 stock | BasketService.java:51-57**: PATCH quantity has no stock check, so quantity can exceed available stock (10); flow 6 says "add or update" rejected. Known gap C2. Resolution: change code (or explicitly record as known defect in the requirement set so the test is expected-fail).
- **API-D05 | A | user-flow 6 | BasketService.java:37-43**: Repeated POST merges beyond stock (only incoming qty is checked; comment says intentional gap). Resolution: change code, same reason as D04.
- **API-D06 | A | user-flow 6 ("Checkout re-validates stock") | OrderService.java:103-107**: place-order only checks `inStock` flag, not quantity vs available stock, so over-stock basket (via D04/D05) places successfully. Also `previewOrder` (:73-94) has no stock check at all. Resolution: change code.
- **API-D07 | A | user-flow 11 ("basket is not left half-applied silently") | OrderService.java:175-177**: Reorder adds lines one by one via `addItem`; a later line that throws (e.g. qty >10 from an overflowed original order) leaves earlier lines already in basket. Resolution: change code (validate all, then apply) or weaken requirement.
- **API-D08 | A | user-flow 11 | OrderService.java:157-169**: Reorder works on CANCELLED orders too; flow only says "past orders" (no conflict but unspecified). Treat as B/D; resolution: add requirement line.
- **API-D09 | A | user-flow 9 | AddressController.java:33-61 (only GET/POST/DELETE)**: "Edit a saved address" and "mark one address as default" after creation are not implementable via API (no PUT/PATCH). Only `isDefault` at create. Resolution: change requirement (edit/set-default out of scope) or add endpoints.
- **API-D10 | A | user-flow 9 | AddressService.java:65-69**: "Deleting the default clears default; another address can be set as default" - code instead auto-promotes the first remaining address to default and offers no way to set one. Resolution: change requirement to match code (promotion is saner), update flow text.
- **API-D11 | A | user-flow 14 ("Move a wishlist item to basket") | WishlistController.java:33-61, WishlistService.java:48-55**: No move-to-basket endpoint; service method is dead code. Client must POST basket item then DELETE wishlist item. Resolution: change requirement to describe the two-call composition (and note it does not remove atomically), or add endpoint.
- **API-D12 | A | user-flow 7 ("Order stores promo code and discount") ok; but "Invalid ... rejected without placing" ok; "promo drops total below minimum rejected at place (or preview)"** - met (OrderService.java:111-113), note: min applies to total incl. delivery fee, whereas flow 12 says "basket subtotal is below the configured minimum" (step 1) vs "payable total" (expected). Contradictory wording; code uses payable total incl. fee. Resolution: change requirement wording to "payable total (after discount, incl. delivery fee) >= 25.00".
- **API-D13 | A | FR-7.2 / C11 ("stricter signup password/email rules") | SignUpRequest.java:7-8, AuthService.java:23-41**: Password rules implemented; email rules are only Bean-Validation `@Email` + trim/lowercase (accepts e.g. `a@b`). No requirement states email rule though C11 title promises one. Resolution: change requirement (state exactly "@Email + trim + lowercase") - or tighten code.
- **API-D14 | A | FR-7.3 | AuthService.java:52-57**: Failed sign-in returns HTTP 400, not 401; wrong password and unknown email are indistinguishable (good for security). FR-7.3 does not specify. Resolution: change requirement to specify 400 `BAD_REQUEST` "Invalid email or password" (or change code to 401 - more conventional; pick one and test).
- **API-D15 | A | NFR-5 (secrets not hardcoded) | auth application.yml:13**: JWT secret comes from `AUTH_JWT_SECRET` but a hardcoded fallback default literal is committed; service starts silently with the well-known secret. Backend holds no secret (delegates to auth). Resolution: change requirement to "overridable via env; dev default allowed" or fail-fast when unset in non-dev.
- **API-D16 | A | FR-7.5 / NFR-3 ("clear error messages") | AuthClient.java:20-40, AuthInterceptor.java:36-41**: If auth is down (connection refused -> `ResourceAccessException`, not a `RestClientResponseException`) the exception is uncaught -> HTTP 500 with Spring default body; if auth returns 5xx -> 401 "Auth service unavailable" (wrong status class). Resolution: change code (503 mapped) - NFR-3 "clear error messages".
- **API-D17 | A | NFR-3 | GlobalExceptionHandler.java:16-42 (no handlers for HttpMessageNotReadable, TypeMismatch, generic Exception) ; auth GlobalExceptionHandler.java:13-39 same**: malformed JSON body, non-numeric `page`/`size`, missing body yield Spring's default error JSON (timestamp/status/error/path) rather than `{message}`; unmatched route likewise. Resolution: change code or restate error contract to "400/404 default Spring body for protocol errors".
- **API-D18 | A | FR-2 | ProductController.java:34 (`size` default 10), ProductService.java:24,85**: FR-2 says default page size 8; API default is 10, minimum 5 enforced silently (size=1 returns 5). The frontend likely passes 8 explicitly (not verified here). Resolution: change requirement to describe the API (default 10, min 5) and keep 8 as UI-only; or change default.
- **API-D19 | A | FR-8 | OrderController.java:91 / BasketController.java:37-67**: All FR-8 APIs exist. FR-8 "Read and update basket" is met by GET/POST/PATCH/DELETE. OK (kept for traceability, no drift). *(No action.)*
- **API-D20 | A | FR-5.1 ("Required fields shall be validated") | ShippingInfoRequest.java:6-10**: Only `@NotBlank`; no phone/postal format or length limits; whitespace-only rejected, anything else accepted. Meets literal text. Resolution: requirement fine; add explicit "non-blank only" statement to avoid over-testing.
- **API-D21 | A | FR-7.4 | AuthController.java:38-39,85-90**: Auth service itself also issues `Set-Cookie: access_token` (not HttpOnly, not Secure, 1-day max-age hard-coded, ignoring `AUTH_JWT_TTL_SECONDS`) although FR-7.4 says the *frontend* stores the cookie. Resolution: change requirement/doc (document server cookie) and align max-age with TTL or drop cookie.
- **API-D22 | A | NFR-5 (CORS) | WebConfig.java:26-29 (both services)**: CORS configured for `/api/v1/**` with origins from `CORS_ALLOWED_ORIGINS` (default localhost:5173/127.0.0.1:5173); no mobile origin and no `PUT`; preflight OPTIONS to protected paths bypasses auth (AuthInterceptor.java:20) - requirement met. Mobile native clients do not use CORS. No drift; testable as: OPTIONS with allowed Origin -> 200 + `Access-Control-Allow-*` without Authorization; disallowed origin -> 403.

### B - behaviour with no requirement
- **API-D23 | B | none | AddressController/WishlistController/OrderController (cancel/reorder), ProductController.java:20-25 (featured), category filter**: Entire C1..C13 feature set (category, stock limits, promo, delivery fee, saved addresses, cancel, reorder, min order, change password, wishlist, featured) is absent from `requirements/functional-requirements.md` (only FR-1..FR-10). Only FR-1 mentions "featured products (>=4)". Resolution: change requirement (add FR-11..FR-22 derived from the catalogue below).
- **API-D24 | B | none | PromoService.java:29-34**: Concrete promo codes (SAVE10, EXPIRED10, SAVE20MIN, FLAT5) and rules exist only in code. Resolution: change requirement (list codes as seed data).
- **API-D25 | B | none | DeliveryFeeService.java:12-33**: City fees (Austin 5.00, Dallas 6.50, Houston 7.00, default 8.00, free >=150.00 post-discount, case/whitespace-insensitive) are code-only. Resolution: change requirement.
- **API-D26 | B | none | MinOrderService.java:11**: Minimum order 25.00 on payable total (incl. fee) is code-only. Resolution: change requirement.
- **API-D27 | B | none | OrderService.java:32,137-139**: Cancel window 24h (strictly greater than 24h rejected), only from PLACED_COD; error on second cancel is 400 not 409. Resolution: change requirement.
- **API-D28 | B | none | OrderController.java:128-137**: `addressId` takes precedence over `shippingInfo` when both are given; neither -> 400 "Either addressId or shippingInfo is required"; foreign/unknown addressId -> 404. Resolution: change requirement.
- **API-D29 | B | none | OrderService.java:82-93**: Preview returns `status`-less response but internally a `PLACED_COD` order with id "preview"; preview also enforces non-empty basket and min order (400 on empty basket). Resolution: change doc (preview can 400 for empty basket/min amount).
- **API-D30 | B | none | OrderService.java:195-197**: `GET /orders` returns insertion order (oldest first) and includes cancelled orders; no pagination. Resolution: change requirement (specify ordering; consider newest-first).
- **API-D31 | B | none | WishlistService.java:26-31**: Duplicate wishlist add returns 201 with existing item (idempotent); OOS product may be wishlisted; flow 14 leaves rule open (see D-vague). Resolution: change requirement to pin down.
- **API-D32 | B | none | AddressService.java:29**: First saved address becomes default automatically; setting `isDefault=true` clears the previous default. Resolution: change requirement.
- **API-D33 | B | none | AuthService.java:89-91, InMemoryUserStore.java:43-45**: Emails are trimmed and lower-cased; uniqueness is case-insensitive; returned `email` is normalised. Resolution: change requirement.
- **API-D34 | B | none | JwtService.java:35-41**: JWT claim layout (sub=email, userId, email, iat, exp 24h default, HS256); FR-7.4 only says "stable user identifier". Resolution: change requirement to state claims and TTL.
- **API-D35 | B | none | AuthInterceptor.java:24-31, AuthController.java:97-101**: 401 messages: `Missing Authorization header`, `Authorization header must be a Bearer token`, `Invalid or expired token`, `Auth service unavailable`. Backend and auth error shapes differ (`{message}` vs `{code,message}`). Resolution: change requirement/doc to state both shapes.
- **API-D36 | B | none | ProductService.java:82-111**: Search is case-insensitive substring over name+description+category; category exact case-insensitive; unknown category -> empty 200. (Unknown-category rule is in flow 5; rest is code-only.) Resolution: change requirement.
- **API-D37 | B | none | BasketService.java:92-96**: Data lost on restart (all stores in-memory incl. users, baskets, orders, addresses, wishlists). FR-7.1 states in-memory only for users. Resolution: change requirement (statement that all state is in-memory; clean-slate = restart).
- **API-D38 | B | none | AuthService.java:63-87**: change-password looks up by userId then email; rejects when new == current *before* checking current is correct (so correct-current/same-new and wrong-current/same-new both give the same 400 text). Resolution: document ordering of validations.

### C - docs contradicting / lagging code
- **API-D39 | C | docs/api-reference.md (whole file)**: Documents only products list/detail, basket, checkout preview, POST/GET orders. Missing: `GET /products/featured`, query params (`page,size,search,category`), `GET /orders`, `POST /orders/{id}/cancel`, `POST /orders/{id}/reorder`, `/addresses` (3 endpoints), `/wishlist` (3 endpoints), all `/auth/*` endpoints on :8081. Resolution: change doc.
- **API-D40 | C | docs/api-reference.md:3-4 vs B/auth**: No mention that basket/checkout/orders/addresses/wishlist require `Authorization: Bearer <token>` (401 otherwise). Resolution: change doc.
- **API-D41 | C | docs/api-reference.md (checkout/preview and POST /orders request+response)**: Request lacks `addressId`, `promoCode`; responses lack `promoCode`, `discountAmount`, `deliveryFee`; `shippingInfo` is optional when `addressId` is given. Sample `totalAmount: 0` ignores fee and min order. Resolution: change doc.
- **API-D42 | C | docs/api-reference.md (DELETE basket item "Response 204")**: also 404 when item absent; `PATCH` 404 likewise; POST/PATCH 400 for stock violations not listed. Resolution: change doc.
- **API-D43 | C | docs/api-reference.md (Error format "For 400/404")**: Omits 401 and the auth `{code,message}` shape; message for validation is `Validation failed for: <fields>`. Resolution: change doc.
- **API-D44 | C | docs/api-reference.md `GET /products` "Returns all products"**: it is paginated (default size 10, min 5) and filterable. Resolution: change doc.
- **API-D45 | C | requirements/README.md "Out of Scope: User authentication and account management; Promotions and coupons"**: contradicts FR-7 (auth), FR-9 (account page) and implemented promos/addresses/password change. Also lists `backend` as "persistence" while everything is in-memory, and omits `auth` component. Resolution: change requirement README.
- **API-D46 | C | docs/setup-guide.md:11-21 (Start backend)**: Never says to start `auth` (port 8081) though every protected backend call depends on it (AuthClient default `http://localhost:8081/api/v1`); no env vars documented (`AUTH_BASE_URL`, `AUTH_JWT_SECRET`, `AUTH_JWT_TTL_SECONDS`, `CORS_ALLOWED_ORIGINS`, `SERVER_PORT`); "Recommended startup order" starts only backend. Resolution: change doc (also contradicts NFR-8 "runnable independently ... backend and auth as separate processes").
- **API-D47 | C | docs/setup-guide.md quick sanity check / docs/user-flows.md "Mobile parity checklist"**: Mobile reorder/change-password/wishlist marked "planned" while backend supports them (not an API drift; flag for UI analysis).
- **API-D48 | C | docs/user-flows.md flow 6**: says "(or configured max)"; code max is hard-coded 10 (Product.java:19) and only add-time; flow 3 expected result says `totalAmount` not mentioning fee. Resolution: change doc.

### D - requirement too vague to test
- **API-D49 | D | NFR-2**: "Product list response time under 500 ms for local dataset" - no percentile, hardware, warm/cold, measurement method; "Basket update ... reflected in UI within 300 ms" - UI-timing, no measurement point. Resolution: change requirement (e.g. p95 over 20 warm requests, 39 products, local).
- **API-D50 | D | NFR-3 "clear error messages"**: no definition (format, content). Resolution: change requirement to the error-body contracts (`{message}` / `{code,message}`) and message catalogue.
- **API-D51 | D | NFR-4 "clear and consistent"/"near relevant fields"**: UI-only, subjective. Resolution: change requirement (explicit field-level error placement acceptance criteria) - out of API scope.
- **API-D52 | D | NFR-5 "Input validation shall be enforced at backend boundaries"**: no list of rules. Resolution: change requirement to reference per-field rules (catalogue below).
- **API-D53 | D | NFR-7 "structured logging for key events"**: no format/fields/events schema. Resolution: change requirement (JSON log with event, userId, orderId).
- **API-D54 | D | NFR-6 "Basic automated tests exist"**: not API-testable; coverage threshold unspecified (Drill4J gives numbers). Resolution: change requirement to a measurable coverage target or drop.
- **API-D55 | D | FR-7.4 "stable user identifier (e.g., user ID or email)"**: ambiguity; code uses both. Resolution: change requirement (claims `userId` + `email`).
- **API-D56 | D | user-flow 14 "OOS handling follows explicit product rule (allow save vs reject)"; "duplicates are no-ops or rejected clearly"**: alternative outcomes - not testable. Code: allow OOS save, duplicate = 201 no-op. Resolution: change requirement to pin down code behaviour.
- **API-D57 | D | user-flow 7/8 "percent or fixed, per code rules" / "if configured"**: rules unspecified in requirements. Resolution: change requirement (list codes, thresholds - see D24/D25).
- **API-D58 | D | user-flow 10 "while it is still cancellable"/"allowed window"**: window length not stated (code: 24h). Resolution: change requirement.
- **API-D59 | D | FR-2 "pagination controls ... Label"**: UI; API has no total count/page metadata, so "disabled on last page" cannot be derived from the API (client must fetch page N+1 or guess). Resolution: change requirement (note API gap) or add `total` header.

### Counts
A: D01-D22 (D19 is a no-drift note, D22 no-drift note, D08 weak) ~ 20 real; B: D23-D38 = 16; C: D39-D48 = 10 (D47 UI-only); D: D49-D59 = 11. Total 59 ids (57 actionable).

### Top drifts
1. D23/D45: Almost all implemented features (C1-C13) and auth endpoints absent from FRs; README even says auth/promotions are out of scope.
2. D39-D41: `docs/api-reference.md` covers ~35% of the API (no auth, featured, orders list/cancel/reorder, addresses, wishlist, promo/fee fields).
3. D04-D06: stock rules (PATCH over stock, merge overflow, place-order quantity revalidation) not enforced although flow 6 requires.
4. D01/D02: NFR-7 logging and NFR-6 OpenAPI wholly absent.
5. D16/D17/D14: error-contract inconsistencies (auth-down -> 500, protocol errors in Spring default format, two different error shapes, sign-in failure is 400).

## 3. Catalogue of atomic testable API rules (candidate requirements)

### AUTH
- Signup with valid email+password returns 201 with `userId`, `email`, `token` | code only (FR-7.2)
- Signup response sets `access_token` cookie (Path=/, SameSite=Lax) | code only
- Signup missing/blank email returns 400 `VALIDATION_ERROR` "Email is required" | FR-7.2 / code
- Signup with malformed email returns 400 "Email must be valid" | code only (C11)
- Signup with blank password returns 400 "Password is required" | FR-7.2
- Password shorter than 8 chars rejected 400 "Password must be at least 8 characters" | C11 / code
- Password without uppercase / lowercase / digit / special character each rejected 400 with matching message | C11 / code
- Password `P@ssw0rd_123!` is accepted | code comment (PasswordPolicy.java:7)
- Duplicate email signup returns 409 `CONFLICT` | FR-7.2
- Email uniqueness is case-insensitive and ignores surrounding whitespace; stored/returned email is lower-case | code only
- Signin with correct credentials returns 200 with `userId`,`email`,`token` and cookie | FR-7.3
- Signin with wrong password returns 400 "Invalid email or password" | code only
- Signin with unknown email returns the same 400 response as wrong password | code only
- Signin email is case-insensitive | code only
- Token is a HS256 JWT containing `userId`, `email`, `sub`=email, `iat`, `exp` (default +86400s) | FR-7.4 / code
- `POST /auth/verify` with valid Bearer token returns 200 `{userId,email}` | FR-7.3
- `POST /auth/verify` with no header returns 401 "Missing Authorization header" | code only
- `POST /auth/verify` with non-Bearer header returns 401 "Authorization header must be a Bearer token" | code only
- `POST /auth/verify` with tampered or expired token returns 401 "Invalid or expired token" | FR-7.3 / code
- Change password with valid token, correct current, policy-compliant new returns 200 `{"status":"ok"}` | user-flow 13
- After change, old password signin fails and new password works | user-flow 13
- Change password with wrong current password returns 400 "Current password is incorrect" | user-flow 13
- Change password with new == current returns 400 "New password must be different..." | user-flow 13
- Change password with weak new password returns 400 per policy | user-flow 13
- Change password without/with invalid token returns 401 | code only
- Users stored in memory; restart wipes them | FR-7.1

### PRODUCTS
- `GET /products` is public and returns a JSON array of ProductResponse (id,name,description,price,imageUrl,category,inStock) | FR-8 / api-reference
- Default `size` is 10, `page` 0-based; negative page treated as 0; size<5 treated as 5 | code only (FR-2 says 8)
- Results sorted by product id ascending | code only
- `search` filters case-insensitively over name, description, category | code only
- `category` filters exactly, case-insensitively; unknown/blank category: unknown -> empty list 200, blank -> no filter | user-flow 5
- `search` and `category` combine with AND and with pagination | user-flow 5
- `GET /products/featured` returns only featured products sorted by id (currently 8; >=4) | FR-1 / user-flow 1 / C13
- `GET /products/{id}` returns the product; unknown id -> 404 `Product not found: <id>` | FR-3 / FR-8
- Catalogue seed: 39 products, 2 out of stock (p-1009, p-1030) | code only (products.json)

### BASKET
- All basket endpoints require Bearer token (401 otherwise) | FR-7.5
- Basket is empty for a new user: `items=[]`, `totalItems=0`, `subtotal=0` | FR-4
- POST item returns 201 with updated basket | FR-4 / api-reference
- Adding same product twice merges quantity | code only
- `quantity` < 1 or blank `productId` -> 400 `Validation failed for: <field>` | NFR-5
- Unknown product -> 404 | FR-8
- Adding an out-of-stock product -> 400 `Product is out of stock: <id>` | user-flow 6
- Adding quantity > 10 (single request) -> 400 "exceeds available stock (10)" | user-flow 6 / C2
- Merged quantity exceeding 10 via repeated add is NOT rejected (known gap) | code only
- PATCH sets absolute quantity, returns 200 basket; item absent -> 404 | FR-4
- PATCH quantity > 10 is NOT rejected (known gap) | code only
- PATCH quantity < 1 -> 400 | code only
- DELETE returns 204; absent item -> 404 | FR-4
- `lineTotal` = unitPrice*quantity; `subtotal` = sum; `totalItems` = sum of quantities | FR-4
- Baskets are per-user; user B never sees user A's items | FR-7.5

### CHECKOUT
- Preview/place require Bearer token | FR-7.5
- Shipping info needs non-blank fullName, phoneNumber, addressLine, city, postalCode, else 400 | FR-5.1
- Either `addressId` or `shippingInfo` required, else 400 "Either addressId or shippingInfo is required" | code only
- `addressId` wins over `shippingInfo`; unknown/foreign `addressId` -> 404 | code only
- Empty basket -> 400 "Basket is empty" (preview and place) | code only
- `paymentMethod` is always `CASH_ON_DELIVERY` | FR-5.2
- Preview returns shippingInfo, items, totalAmount, paymentMethod, promoCode, discountAmount, deliveryFee | FR-5.3
- totalAmount = subtotal - discount + deliveryFee | user-flows 7/8
- Promo `SAVE10` gives 10% off subtotal | user-flow 7 / C4
- Promo `FLAT5` gives 5.00 off (capped at subtotal) | code only
- Promo `SAVE20MIN` gives 20% only when subtotal >= 100.00, else 400 "requires minimum subtotal" | code only
- Promo `EXPIRED10` -> 400 "Promo code has expired" | user-flow 7
- Unknown promo -> 400 "Invalid promo code: X" | user-flow 7
- Promo codes are case-insensitive and trimmed | code only
- Delivery fee: Austin 5.00, Dallas 6.50, Houston 7.00 (case/space-insensitive), other/blank city 8.00 | user-flow 8 / C5
- Delivery fee is 0.00 when subtotal after discount >= 150.00 | user-flow 8
- Order total (after discount + fee) < 25.00 -> 400 "Order total is below the minimum of 25.00"; exactly 25.00 passes | user-flow 12 / C9
- Preview does not create an order or clear the basket | code only

### ORDERS
- Place order returns 201 with UUID `orderId`, `status=PLACED_COD`, payment COD | FR-5.4 / FR-6
- Successful place clears the basket | FR-5.4
- Failed place (any 400) leaves basket intact and creates no order | NFR-3 / user-flow 6
- Place with out-of-stock line -> 400 `Product is out of stock` | user-flow 6 / C3
- Order stores promoCode, discountAmount, deliveryFee | user-flow 7
- `GET /orders` lists only the caller's orders (oldest first), including cancelled | FR-8 / FR-7.5 / FR-9
- `GET /orders/{id}` returns caller's order; other user's or unknown id -> 404 | FR-7.5 / FR-8
- Cancel `PLACED_COD` order within 24h -> 200 status `CANCELLED` | user-flow 10 / C7
- Cancel an already cancelled order -> 400 "cannot be cancelled" | user-flow 10
- Cancel after 24h -> 400 "Cancellation window has expired" | user-flow 10 (window undocumented)
- Cancel another user's order -> 404 | user-flow 10
- Reorder adds in-stock lines to basket (merged) and returns `items,totalItems,subtotal,skippedProductIds` | user-flow 11 / C8
- Reorder with some OOS lines skips them and lists ids in `skippedProductIds` | user-flow 11
- Reorder with all lines OOS -> 400 "No items available to reorder" and basket unchanged | user-flow 11
- Reorder of unknown/foreign order -> 404 | user-flow 11

### ADDRESSES
- Address endpoints require Bearer token | FR-7.5
- Create returns 201 with `id` and `isDefault`; all five fields non-blank else 400 | user-flow 9 / C6
- First address of a user is default automatically | code only
- Creating with `isDefault=true` clears previous default | user-flow 9
- List returns only the caller's addresses | user-flow 9
- Delete returns 204; unknown or foreign id -> 404 | user-flow 9
- Deleting the default promotes another remaining address to default | code only (flow says "clears")
- Placing order / preview with saved `addressId` prefills shipping | user-flow 9

### WISHLIST
- Wishlist endpoints require Bearer token | FR-7.5
- Add returns 201 with {productId,name,price,imageUrl,category,inStock}; unknown product -> 404 | user-flow 14 / C12
- Duplicate add is idempotent (201, single entry) | user-flow 14 (vague)
- Out-of-stock product can be wishlisted | code only
- List returns only the caller's items | user-flow 14
- Remove returns 204; absent item -> 404 | user-flow 14
- No server-side move-to-basket endpoint | code only

### PLATFORM (NFR)
- Backend and auth run as separate processes on 8080 / 8081; ports via `SERVER_PORT` | FR-7.1 / NFR-8
- Backend verifies tokens by calling auth `POST {AUTH_BASE_URL}/auth/verify` | FR-7.3 / code
- Missing `Authorization` on protected route -> 401 "Missing Authorization header" | FR-7.5
- Non-Bearer scheme -> 401 "Authorization header must be a Bearer token" | FR-7.5
- Invalid/expired token -> 401 "Invalid or expired token" | FR-7.4
- Auth service 5xx -> 401 "Auth service unavailable"; auth unreachable -> 500 (defect) | code only
- `OPTIONS` preflight to protected endpoints is not authenticated | NFR-5
- CORS allows origins from `CORS_ALLOWED_ORIGINS` (default localhost:5173,127.0.0.1:5173) for GET/POST/PATCH/DELETE/OPTIONS | NFR-5
- JWT secret read from `AUTH_JWT_SECRET` env (default fallback present) | NFR-5
- Backend error body is `{"message"}`; auth error body is `{"code","message"}` | NFR-3 / code
- Backend validation error message format `Validation failed for: <fields>` | NFR-3 / code
- Unknown product/basket item/order/address/wishlist item -> 404 | NFR-3
- Basket/order/address/wishlist data are isolated per user | FR-7.5
- Structured logging of basket updates / checkout / order placement | NFR-7 (NOT implemented)
- OpenAPI contract | NFR-6 (NOT implemented)
- Product list local response time < 500 ms | NFR-2 (needs definition)
