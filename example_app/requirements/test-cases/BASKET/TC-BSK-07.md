---
id: TC-BSK-07
title: Empty basket page shows the empty message and a products link
reqs: ["REQ-BSK-02"]
priority: medium
type: ui
layer: e2e
mode: playwright
effort: S
risk: low
grade: The empty-state message and products link are deterministic UI checks with no clearly matching existing test; no impact data.
---

## Preconditions
New user bsk02.empty.<timestamp>@example.com is signed in.

## Steps
1. Open /basket => 'Your basket is empty.' is shown and there are no basket lines.
2. Inspect the empty state => A link to the products page is visible.
3. Click the products link => The product list is displayed.
