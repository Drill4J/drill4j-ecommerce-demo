# Example E-commerce App Requirements

## Goal

Build an example e-commerce application with:

- Java-based backend API.
- React-based web frontend.
- Mobile app for iOS and Android.

The app must support product discovery, basket management, and checkout with
Cash on Delivery (COD) only.

## In Scope

- Home page, product list (search, category filter, pagination), product details.
- Basket page.
- Checkout flow (shipping, payment selection, review, place order) with promo codes, delivery fee and minimum order amount.
- Order confirmation, order history, cancel and reorder.
- Authentication (sign up, sign in, JWT) and account management (account page, saved addresses, change password).
- Wishlist.

## Out of Scope (MVP)

- Online payment gateways and payment integrations (Cash on Delivery only).
- Inventory management dashboard.
- Shipment tracking integrations.
- Editing a saved address or changing the default after creation.
- Persistence: all state is in memory.

## Planned

- Mobile app parity (iOS and Android) - see `catalog/MOBILE.md`; verified on real devices in a later iteration.

## System Components

- `auth` - Java auth service: sign up, sign in, JWT issue and verify (in-memory users).
- `backend` - Java REST API and business logic (in-memory state).
- `frontend` - React web application.
- `mobile` - React Native application for iOS and Android.

## Core Entities

- Product
- Basket
- Basket item
- Order
- Order item
- Shipping information

## Requirements catalog

The **source of truth** is `catalog/*.md` (stable `REQ-<AREA>-<NN>` ids, see `catalog/INDEX.md`). The legacy documents below remain as background; where they differ, the catalog wins. Known mismatches between requirements, application and tests are tracked in `DRIFT.md`.

| Legacy reference | Catalog area |
|---|---|
| FR-1 | HOME |
| FR-2, FR-3 | CATALOG |
| FR-4 | BASKET |
| FR-5.x, FR-6 | CHECKOUT, ORDER |
| FR-7.x | AUTH |
| FR-8 | PRODUCTS API (CATALOG), BASKET, CHECKOUT, ORDER |
| FR-9 | ACCOUNT |
| FR-10, NFR-1 (mobile) | MOBILE |
| NFR-2..NFR-8 | PLATFORM |
| user-flows 5-14 | CATALOG, BASKET, CHECKOUT, ORDER, ACCOUNT, WISHLIST |

## References

- Functional requirements: `functional-requirements.md`
- Non-functional requirements: `non-functional-requirements.md`
