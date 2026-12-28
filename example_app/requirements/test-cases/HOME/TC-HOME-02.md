---
id: TC-HOME-02
title: Header brand link returns to the home page from other pages
reqs: ["REQ-HOME-01"]
priority: medium
type: functional
layer: e2e
mode: playwright
effort: S
risk: low
grade: Brand-link routing is a deterministic browser flow, but the signed-out /basket step should expect or avoid the sign-in redirect indicated by E2E-016 (no impact data).
---

## Preconditions
Signed out.

## Steps
1. Open http://localhost/products => The products page is shown and the header contains "Example Store".
2. Click "Example Store" in the header. => The URL path is `/` and the hero heading is visible.
3. Open http://localhost/basket => The basket page is shown.
4. Click "Example Store" in the header. => The URL path is `/` and the hero heading is visible.
