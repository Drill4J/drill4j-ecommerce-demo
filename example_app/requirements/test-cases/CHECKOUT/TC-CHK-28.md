---
id: TC-CHK-28
title: Placement shows no artificial delay or payment authorization text
reqs: ["REQ-CHK-11"]
priority: medium
type: ui
layer: e2e
mode: playwright
effort: S
risk: medium
grade: Artificial delay and transient authorization text (REQ-CHK-11 known gap) are observable between the click and confirmation in the browser (no impact data).
---

## Preconditions
Logged-in user with 1 x T-40.00; on the review step; idle environment.

## Steps
1. Click Place order and start a timer. => The confirmation appears after the POST /orders response, which takes under 2 s.
2. Observe all text shown between the click and the confirmation. => No payment authorization or processing-payment message appears.
3. Check the confirmation page. => It shows total 45.00.

## Notes
Known-gap requirement. Expected to fail until the gap is closed.
