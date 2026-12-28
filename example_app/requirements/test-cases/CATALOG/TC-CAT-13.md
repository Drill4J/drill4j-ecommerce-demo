---
id: TC-CAT-13
title: Category button toggles the filter and aria-pressed
reqs: ["REQ-CAT-04"]
priority: critical
type: functional
layer: e2e
mode: playwright
effort: S
risk: medium
automation: ["e2e:products-and-basket.spec.ts#C1 Select category filter updates product list"]
grade: C1 is left unlinked because its name shows only filtering, and linking it would leave the toggle-off and aria-pressed behaviour (REQ-CAT-04 known gap) unimplemented.
---

## Preconditions
Seed catalog is loaded.

## Steps
1. Open http://localhost and click the 'Gaming' button. => Exactly 4 cards are shown, each with category Gaming.
2. Inspect the category buttons and pagination. => 'Gaming' has aria-pressed=true, no other category button does, and no pagination controls are shown.
3. Click 'Gaming' again. => 'Gaming' is no longer pressed and the unfiltered list shows 8 cards on 'Page 1'.

## Notes
Known-gap requirement (DRIFT-011): tests the target behaviour and is expected to fail until the gap is closed.
