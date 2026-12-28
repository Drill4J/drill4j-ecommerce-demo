# Requirement index (generated - do not edit)

69 requirements: 36 implemented, 30 known-gap, 3 planned, 0 out-of-scope.

| ID | Title | Status | Layers | Source | Drift |
|---|---|---|---|---|---|
| REQ-ACC-01 | Account page | known-gap | e2e | FR-9, E2E-014 | DRIFT-014 |
| REQ-ACC-02 | Saved addresses | implemented | unit, api, e2e | user-flow 9, C6 | DRIFT-025 |
| REQ-ACC-03 | Change password | known-gap | unit, api, e2e | user-flow 13, C10 | DRIFT-028 |
| REQ-AUT-01 | Separate in-memory auth service | implemented | integration | FR-7.1, NFR-8 | DRIFT-018 |
| REQ-AUT-02 | Sign-up API | implemented | unit, api, e2e | FR-7.2, C11 | DRIFT-028, DRIFT-037 |
| REQ-AUT-03 | Sign-in API | implemented | unit, api, e2e | FR-7.3 | DRIFT-028, DRIFT-037 |
| REQ-AUT-04 | JWT contents | known-gap | unit | FR-7.4 | DRIFT-028 |
| REQ-AUT-05 | Token verification | implemented | unit, api | FR-7.3 | DRIFT-037 |
| REQ-AUT-06 | Web sign-up and sign-in | implemented | e2e | FR-7.2, FR-7.3, FR-7.4, E2E-002, E2E-003 | DRIFT-028 |
| REQ-AUT-07 | Sign out | known-gap | e2e | FR-7.4 | DRIFT-004 |
| REQ-AUT-08 | Route protection | known-gap | e2e | FR-7.5, E2E-016 | DRIFT-019 |
| REQ-AUT-09 | Backend authentication | known-gap | unit, api, integration | FR-7.3, FR-7.5, NFR-5 | DRIFT-020, DRIFT-037 |
| REQ-BSK-01 | Basket access | implemented | api, e2e | FR-7.5, E2E-016 | DRIFT-037 |
| REQ-BSK-02 | Basket content and totals | implemented | unit, api, e2e | FR-4, user-flow 2 | DRIFT-036 |
| REQ-BSK-03 | Change quantity | implemented | unit, api, e2e | FR-4, E2E-008 | DRIFT-029 |
| REQ-BSK-04 | Remove item | implemented | unit, api, e2e | FR-4 | - |
| REQ-BSK-05 | Add item (API) | implemented | unit, api | FR-4, FR-8, user-flow 6 | DRIFT-037 |
| REQ-BSK-06 | Stock limit | known-gap | unit, api, e2e | user-flow 6, C2 | DRIFT-006 |
| REQ-BSK-07 | Basket is per user | known-gap | api, e2e | FR-7.5, E2E-015 | DRIFT-004 |
| REQ-BSK-08 | Basket errors are visible | known-gap | e2e | user-flow 6, NFR-4 | DRIFT-005 |
| REQ-BSK-09 | Start checkout | implemented | e2e | FR-5 | - |
| REQ-CAT-01 | Product list | implemented | e2e | FR-2 | - |
| REQ-CAT-02 | Pagination | known-gap | api, e2e | FR-2, code-only | DRIFT-010 |
| REQ-CAT-03 | Search | implemented | unit, api, e2e | user-flow 5, code-only | DRIFT-002 |
| REQ-CAT-04 | Category filter | known-gap | unit, api, e2e | user-flow 5, C1 | DRIFT-011 |
| REQ-CAT-05 | Add to basket from the list | known-gap | e2e | FR-2, FR-7.5, E2E-005 | DRIFT-005 |
| REQ-CAT-06 | Seed data contract | implemented | unit | code-only (products.json) | DRIFT-031 |
| REQ-PRD-01 | Product details content | implemented | api, e2e | FR-3, FR-8, user-flow 1 | - |
| REQ-PRD-02 | Quantity and add to basket | known-gap | e2e | FR-3, user-flow 6, E2E-007, C2 | DRIFT-005, DRIFT-012 |
| REQ-PRD-03 | Products API | implemented | api | FR-8 | DRIFT-017 |
| REQ-CHK-01 | Checkout steps | known-gap | e2e | FR-5 | DRIFT-007, DRIFT-016 |
| REQ-CHK-02 | Shipping information | known-gap | api, e2e | FR-5.1, E2E-010, NFR-4 | DRIFT-009, DRIFT-037 |
| REQ-CHK-03 | Saved address at checkout | implemented | e2e | user-flow 9, C6 | DRIFT-002 |
| REQ-CHK-04 | Payment method | implemented | api, e2e | FR-5.2, E2E-011 | DRIFT-009 |
| REQ-CHK-05 | Order preview | implemented | unit, api, e2e | FR-5.3, user-flow 12 | DRIFT-006 |
| REQ-CHK-06 | Order review | implemented | e2e | FR-5.3, E2E-012 | DRIFT-036 |
| REQ-CHK-07 | Promo codes | known-gap | unit, api, e2e | user-flow 7, C4 | DRIFT-003, DRIFT-013 |
| REQ-CHK-08 | Delivery fee | implemented | unit, api, e2e | user-flow 8, C5 | DRIFT-003 |
| REQ-CHK-09 | Total | implemented | unit, api, e2e | user-flow 3, 7, 8 | - |
| REQ-CHK-10 | Minimum order | implemented | unit, api, e2e | user-flow 12, C9 | DRIFT-003 |
| REQ-CHK-11 | Place order | known-gap | unit, api, e2e | FR-5.4, NFR-3, user-flow 3 | DRIFT-006, DRIFT-015 |
| REQ-CHK-12 | Address resolution | implemented | unit, api | user-flow 9, code-only | DRIFT-002 |
| REQ-HOME-01 | Home page content | implemented | e2e | FR-1, code-only (HomePage.tsx) | DRIFT-009 |
| REQ-HOME-02 | Featured products | implemented | api, e2e | FR-1, user-flow 1, C13 | DRIFT-032 |
| REQ-HOME-03 | Navigation | implemented | e2e | FR-1, code-only | - |
| REQ-HOME-04 | Unknown route | implemented | e2e | code-only (AppRoutes.tsx) | DRIFT-002 |
| REQ-MOB-01 | Core flow parity | planned | e2e (device), manual | FR-10 | DRIFT-033 |
| REQ-MOB-02 | Extended flow parity | planned | e2e (device), manual | user-flow 11, 13, 14 | DRIFT-033 |
| REQ-MOB-03 | Shared codebase | planned | manual | NFR-1 | DRIFT-033 |
| REQ-ORD-01 | Order confirmation | known-gap | e2e | FR-6, user-flow 4, E2E-015 | DRIFT-008 |
| REQ-ORD-02 | Order read APIs | implemented | unit, api | FR-8, FR-7.5 | DRIFT-037 |
| REQ-ORD-03 | Cancel order | known-gap | unit, api, e2e | user-flow 10, C7 | DRIFT-003, DRIFT-014 |
| REQ-ORD-04 | Reorder | known-gap | unit, api, e2e | user-flow 11, C8 | DRIFT-002, DRIFT-024 |
| REQ-PLT-01 | Technology and structure | implemented | manual | NFR-1, NFR-6 | - |
| REQ-PLT-02 | Setup and independent runs | known-gap | manual | NFR-8 | DRIFT-018 |
| REQ-PLT-03 | CORS | implemented | integration | NFR-5 | DRIFT-037 |
| REQ-PLT-04 | Secrets | known-gap | unit | NFR-5 | DRIFT-023 |
| REQ-PLT-05 | Error contracts | known-gap | api | NFR-3, NFR-5 | DRIFT-020 |
| REQ-PLT-06 | Atomic order creation | known-gap | unit, integration | NFR-3 | DRIFT-027 |
| REQ-PLT-07 | Structured logging | known-gap | integration | NFR-7 | DRIFT-021 |
| REQ-PLT-08 | API contract | known-gap | api | NFR-6 | DRIFT-022, DRIFT-017 |
| REQ-PLT-09 | Performance targets | known-gap | api, e2e | NFR-2 | DRIFT-027 |
| REQ-PLT-10 | Automated test coverage | known-gap | unit, api | NFR-6 | DRIFT-027, DRIFT-037 |
| REQ-PLT-11 | Form errors are visible | known-gap | e2e | NFR-4 | DRIFT-027 |
| REQ-PLT-12 | In-memory state | implemented | manual | FR-7.1, code-only | DRIFT-002 |
| REQ-WSH-01 | Wishlist access and scope | implemented | api, e2e | FR-7.5, user-flow 14 | DRIFT-037 |
| REQ-WSH-02 | Add to wishlist | implemented | unit, api, e2e | user-flow 14, C12 | DRIFT-026 |
| REQ-WSH-03 | List and remove | implemented | api, e2e | user-flow 14 | - |
| REQ-WSH-04 | Move to basket | known-gap | e2e | user-flow 14 | DRIFT-026, DRIFT-012 |
