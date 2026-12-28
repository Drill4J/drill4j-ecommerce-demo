---
id: TC-BSK-22
title: UI clears and reloads the basket across sign-out and sign-in without a page reload
reqs: ["REQ-BSK-07"]
priority: critical
type: security
layer: e2e
mode: playwright
effort: L
risk: high
grade: Known gap: stale basket state across sign-out and sign-in without a reload is only observable in the browser, and E2E-015 does not clearly check the no-reload condition; no impact data.
---

## Preconditions
User A bsk07.uia.<timestamp>@example.com has P1 quantity 2. User B bsk07.uib.<timestamp>@example.com has P2 quantity 1. User A is signed in.

## Steps
1. Open /basket, then set window.__noReload = true => Only P1 is shown and the header shows 'Basket (2)'.
2. Sign out using the UI control => P1 and 'Basket (2)' are no longer shown.
3. Sign in as user B through in-app navigation => The header shows 'Basket (1)' without a manual reload.
4. Open the basket through the header link => Only P2 is shown and P1 is absent.
5. Evaluate window.__noReload => It is true, so no full page reload happened.
6. Sign out, sign in as user A and open the basket through the header link => Only P1 with quantity 2 is shown and the header shows 'Basket (2)'.

## Notes
Known gap (DRIFT-004). Expected to fail until the gap is closed.
