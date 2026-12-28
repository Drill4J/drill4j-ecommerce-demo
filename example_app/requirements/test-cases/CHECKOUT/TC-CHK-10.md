---
id: TC-CHK-10
title: Default or first address is preselected, prefills fields, and editing reverts
reqs: ["REQ-CHK-03"]
priority: high
type: functional
layer: e2e
mode: playwright
effort: L
risk: medium
grade: Preselection, prefill and revert-on-edit need two users with seeded addresses and are visible only in the UI (no impact data).
---

## Preconditions
User A has saved addresses A1 (Austin, 100 Congress Ave) and A2 (Dallas, 200 Main St, default). User B has A1 then A3 (Houston, 300 Bay St) with no default. Both have 1 x T-40.00.

## Steps
1. As user A, open checkout. => A2 is preselected and all five fields show A2's values.
2. Select A1. => All five fields show A1's values.
3. Change address line to '101 Congress Ave'. => The selector changes to 'Enter a new address' and the edited value remains.
4. As user B, open checkout. => The first listed address is preselected and the fields show its values.
