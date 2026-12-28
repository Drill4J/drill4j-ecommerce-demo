---
id: TC-HOME-05
title: Each featured product card shows all required elements
reqs: ["REQ-HOME-02"]
priority: high
type: ui
layer: e2e
mode: playwright
effort: M
risk: medium
grade: Image loading, displayed values and per-card controls are deterministic browser assertions that no existing test name clearly covers, and the displayed price raises this above cosmetic risk (no impact data).
---

## Preconditions
Seed data loaded. Signed out. The response of GET {API}/products/featured is available for comparison.

## Steps
1. Open http://localhost/ and wait for the featured cards. => 8 cards are shown.
2. Inspect the image on every card. => Each card has a visible image that loads successfully (natural width greater than 0).
3. Compare the name, category and price on every card with the matching API item. => Each card shows all three values, and they match the API item (price compared numerically).
4. Inspect the controls on every card, including the out-of-stock one. => Each card has a "Details" link and an "Add to basket" button.

## Notes
The enabled state of the button on the out-of-stock card is not asserted because it is unspecified.
