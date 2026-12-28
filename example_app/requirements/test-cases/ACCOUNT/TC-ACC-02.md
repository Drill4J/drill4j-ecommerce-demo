---
id: TC-ACC-02
title: Account page shows the empty state when the user has no orders
reqs: ["REQ-ACC-01"]
priority: medium
type: boundary
layer: e2e
mode: playwright
effort: S
risk: low
grade: The empty-orders message and absence of rows and View controls are deterministic UI state (REQ-ACC-01 known gap; no impact data).
---

## Preconditions
New user acc01.empty.{ts}@example.com, password Passw0rd!2026, with no orders.

## Steps
1. Sign in as acc01.empty.{ts}@example.com => Sign-in succeeds
2. Open http://localhost/account => The email acc01.empty.{ts}@example.com is shown
3. Inspect the orders section => The text 'You have no orders yet.' is shown and there are no order rows or View controls

## Notes
Known gap (DRIFT-014). May fail until closed.
