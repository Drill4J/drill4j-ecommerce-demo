---
id: TC-ACC-15
title: Account page saves, tags and deletes addresses
reqs: ["REQ-ACC-02"]
priority: high
type: ui
layer: e2e
mode: playwright
effort: M
risk: medium
automation: ["e2e:checkout-account-and-protection.spec.ts#C6 Save address on Account and place order with saved address"]
grade: Default tags, deletion and reload persistence are user-visible state, and the existing test names only the address save step (no impact data).
---

## Preconditions
New user acc02.ui.{ts}@example.com, password Passw0rd!2026, is signed in with no addresses.

## Steps
1. Open /account and save an address at '1 A St' with fullName 'Ann Test', city 'Springfield', postalCode '12345', country 'US' => The address is listed with a 'Default' tag
2. Save a second address at '2 B St' without selecting default => Both are listed; only '1 A St' has the 'Default' tag
3. Look for edit or set-as-default controls on the saved addresses => No such controls exist
4. Delete '1 A St' => It disappears and '2 B St' now has the 'Default' tag
5. Reload the page => Only '2 B St' is listed, with the 'Default' tag
