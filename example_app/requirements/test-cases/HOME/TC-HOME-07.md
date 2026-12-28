---
id: TC-HOME-07
title: Signed-out header and home page navigation
reqs: ["REQ-HOME-03"]
priority: high
type: functional
layer: e2e
mode: playwright
effort: M
risk: medium
automation: ["e2e:home-navigation.spec.ts#E2E-001 Home renders, featured products, navigation, and basket redirects when signed out"]
grade: E2E-001 covers signed-out navigation, but steps 5 and 6 expect /basket while E2E-001 and E2E-016 indicate a sign-in redirect, so the case's expected result needs review (no impact data).
---

## Preconditions
Signed out, fresh browser context with an empty basket.

## Steps
1. Open http://localhost/ and inspect the header. => Home, Products, Wishlist, Basket (0) and Sign in are visible; no user email and no Sign out control are shown.
2. Click "Products" in the header. => The URL path is `/products` and the header still shows Home, Products, Wishlist, Basket (0) and Sign in.
3. Click "Home" in the header. => The URL path is `/`.
4. Click "Browse products" on the home page. => The URL path is `/products`.
5. Return to `/` and click "Open basket". => The URL path is `/basket` and the header links are still visible.
6. Return to `/` and click "Basket (0)" in the header. => The URL path is `/basket`.
7. Return to `/` and click "Wishlist" in the header. => The Wishlist navigation is followed, ending on the wishlist page or a sign-in prompt.

## Notes
Access control for Wishlist is outside this area, so both outcomes are accepted.
