---
id: TC-HOME-10
title: Unknown URLs redirect to the home page
reqs: ["REQ-HOME-04"]
priority: medium
type: negative
layer: e2e
mode: playwright
effort: S
risk: low
grade: Client-side fallback routing is only observable in the browser and takes one short parameterised test (no impact data).
---

## Preconditions
Signed out.

## Steps
1. Open http://localhost/no-such-page directly. => The URL path becomes `/` and the hero heading is visible.
2. Open http://localhost/no/such/nested/page directly. => The URL path becomes `/` and the hero heading is visible.
3. Open http://localhost/productz-404 directly. => The URL path becomes `/` and the header and hero heading are visible, with no blank or error page.
