---
id: TC-AUT-20
title: Signed-out access to each protected route redirects and returns after sign-in
reqs: ["REQ-AUT-08","REQ-AUT-06"]
priority: critical
type: security
layer: e2e
mode: playwright
effort: L
risk: high
automation: ["e2e:checkout-account-and-protection.spec.ts#E2E-016 Protected routes redirect to sign-in when signed out (basket + account)","e2e:home-navigation.spec.ts#E2E-001 Home renders, featured products, navigation, and basket redirects when signed out"]
grade: Existing tests cover only the basket and account redirects, so return-after-sign-in and the checkout, success and wishlist routes (known gap REQ-AUT-08) appear uncovered and need follow-up (no impact data).
---

## Preconditions
User route.<ts>@example.com has one basket item and one order with a known id <orderId>. Browser is signed out before each route.

## Steps
1. Open /basket, then sign in with route.<ts>@example.com and P@ssw0rd_123! => Redirects to /signin, then returns to /basket
2. Sign out (clear cookies), open /checkout and sign in => Redirects to /signin, then returns to /checkout
3. Clear cookies, open /checkout/success/<orderId> and sign in => Redirects to /signin, then returns to /checkout/success/<orderId>
4. Clear cookies, open /account and sign in => Redirects to /signin, then returns to /account
5. Clear cookies, open /wishlist and sign in => Redirects to /signin, then returns to /wishlist

## Notes
REQ-AUT-08 is a known gap. Expected to fail until the gap is closed.
