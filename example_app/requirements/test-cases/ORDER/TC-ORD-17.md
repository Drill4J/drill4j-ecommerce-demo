---
id: TC-ORD-17
title: A failed cancel shows a message next to the action and keeps the list
reqs: ["REQ-ORD-03"]
priority: high
type: negative
layer: e2e
mode: playwright
effort: M
risk: medium
grade: Inline error placement with the list preserved is UI behaviour that can be triggered deterministically by cancelling through the API first, and REQ-ORD-03 is a known gap (no impact data).
---

## Preconditions
buyer-a is signed in with orders A1 and A2, both PLACED_COD. Account is open.

## Steps
1. Without reloading Account, cancel A1 through the API with buyer-a's token. => The API call succeeds and the page still shows the cancel action for A1.
2. Click cancel for A1 on the page. => A 'cannot be cancelled' message appears next to A1's action.
3. Inspect the orders list. => A1 and A2 are both still visible, and the page is not replaced by a full-page error.
4. Reload Account. => A1 is 'CANCELLED' and A2 is 'PLACED_COD'.

## Notes
Known-gap requirement (DRIFT-003, DRIFT-014). It is expected to fail until the gaps are closed.
