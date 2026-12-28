---
id: TC-WSH-05
title: Signed-out user adding from product details is redirected to sign-in
reqs: ["REQ-WSH-02"]
priority: high
type: negative
layer: e2e
mode: playwright
effort: S
risk: high
grade: The redirect triggered by the add control and the absence of the success message are deterministic UI behaviour, with the unspecified post-sign-in wishlist content only recorded (no impact data).
---

## Preconditions
Registered user wsh.guest.<ts>@example.com with an empty wishlist. Browser has no session.

## Steps
1. Open the product details page of P-IN. => The page shows P-IN and an add-to-wishlist control.
2. Click the add-to-wishlist control. => The browser lands on /signin and 'Added to wishlist' is not shown.
3. Sign in as wsh.guest.<ts>@example.com. => Sign-in succeeds.
4. Open /wishlist. => The page loads for the signed-in user. Record whether P-IN is listed; the requirement does not specify this.
