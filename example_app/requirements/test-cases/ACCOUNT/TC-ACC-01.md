---
id: TC-ACC-01
title: Account page shows the signed-in email and the user's own orders
reqs: ["REQ-ACC-01"]
priority: critical
type: functional
layer: e2e
mode: playwright
effort: M
risk: high
automation: ["e2e:checkout-account-and-protection.spec.ts#E2E-014 Account shows signed-in email and orders list after placing an order","e2e:checkout-account-and-protection.spec.ts#E2E-015 Basket and orders are user-scoped (User A vs User B)"]
grade: The email, order rows and user scoping are checked in the account UI and are only partly named by the existing tests (REQ-ACC-01 known gap; no impact data).
---

## Preconditions
User acc01.a.{ts}@example.com has two orders with known id, status, payment method and total. User acc01.b.{ts}@example.com has one order. Password for both: Passw0rd!2026.

## Steps
1. Sign in as acc01.a.{ts}@example.com => Sign-in succeeds
2. Open http://localhost/account => The account page shows the email acc01.a.{ts}@example.com
3. Read the first of the user's orders in the list => Its id, status, payment method and total match the known values
4. Read the second of the user's orders in the list => Its id, status, payment method and total match the known values
5. Search the list for the order id belonging to acc01.b.{ts}@example.com => The id is not shown, and the list has exactly two orders

## Notes
REQ-ACC-01 is a known gap (DRIFT-014). This may fail until the gap is closed.
