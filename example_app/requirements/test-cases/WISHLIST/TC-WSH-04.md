---
id: TC-WSH-04
title: Switching accounts in one browser does not show the previous user's wishlist
reqs: ["REQ-WSH-01"]
priority: high
type: security
layer: e2e
mode: playwright
effort: M
risk: high
grade: Stale client-side data after switching accounts in the same tab can only be observed in the browser (no impact data).
---

## Preconditions
Users wsh.first.<ts>@example.com (A) and wsh.second.<ts>@example.com (B) are registered. A's wishlist contains P-IN and B's is empty.

## Steps
1. Sign in as A and open /wishlist. => P-IN is listed.
2. Sign out. => The UI shows the signed-out state.
3. In the same tab, sign in as B. => Sign-in succeeds.
4. Open /wishlist through the UI navigation. => 'Your wishlist is empty.' is shown and P-IN never appears.
