---
id: TC-HOME-01
title: Home page shows the brand, hero heading and cash-on-delivery welcome text
reqs: ["REQ-HOME-01"]
priority: high
type: ui
layer: e2e
mode: playwright
effort: S
risk: low
automation: ["e2e:home-navigation.spec.ts#E2E-001 Home renders, featured products, navigation, and basket redirects when signed out"]
grade: Static rendering is only observable in the browser; E2E-001 covers home rendering, but its name does not show that the brand or cash-on-delivery text is asserted (no impact data).
---

## Preconditions
Signed out, fresh browser context.

## Steps
1. Open http://localhost/ => The page loads and the URL path is `/`.
2. Inspect the header. => The brand text "Example Store" is visible in the header.
3. Inspect the hero section. => A non-empty hero heading is visible.
4. Read the welcome text in the hero section. => The welcome text is visible and mentions cash-on-delivery checkout ("cash on delivery" or "cash-on-delivery", case-insensitive).
