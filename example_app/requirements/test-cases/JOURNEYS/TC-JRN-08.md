---
id: TC-JRN-08
title: Journey 8: Signed-out visitor explores public pages and is redirected from protected ones
reqs: ["REQ-AUT-08","REQ-BSK-01","REQ-WSH-01","REQ-ACC-01","REQ-PRD-03","REQ-HOME-01","REQ-HOME-04"]
priority: high
type: integration
layer: manual
mode: playwright
effort: M
risk: high
automation: ["e2e:checkout-account-and-protection.spec.ts#E2E-016 Protected routes redirect to sign-in when signed out (basket + account)","e2e:products-and-basket.spec.ts#E2E-005 Add to basket from list requires auth (redirect to sign in)","e2e:home-navigation.spec.ts#E2E-001 Home renders, featured products, navigation, and basket redirects when signed out"]
grade: These e2e tests cover home rendering and the main auth redirects, but by their names not the checkout, wishlist and order history routes, unknown URLs or the Back button (no impact data; known gaps REQ-AUT-08 and REQ-ACC-01).
---

## Preconditions
Clean browser session with no stored token. Unused email explorer+j08-<ts>@example.com.

## Steps
1. Open http://localhost. => The 'Example Store' brand and a hero heading with welcome text mentioning cash on delivery are shown.
2. Browse the product list and open a product. => Both load without sign-in.
3. Try to add the product to the basket. => Sign-in is requested and nothing is added.
4. Visit the basket, checkout, wishlist, account and order history pages in turn, by navigation or direct URL. => Each redirects to sign-in without showing protected content.
5. Open http://localhost/no-such-page-<ts>. => The home page is shown.
6. Register the user, then open the account page. => The account page is shown.
7. Sign out and press the browser Back button. => No protected content is shown and the app redirects to sign-in.

## Notes
Route protection is a known gap. Watch for protected content flashing before a redirect, redirect loops and blank pages on direct URL load.
