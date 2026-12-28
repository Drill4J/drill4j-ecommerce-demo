---
id: TC-CHK-04
title: Client rejects empty and whitespace-only shipping fields
reqs: ["REQ-CHK-02"]
priority: high
type: negative
layer: e2e
mode: playwright
effort: M
risk: medium
grade: Client-side required-field indication for blank and whitespace input (REQ-CHK-02 known gap) exists only in the UI (no impact data).
---

## Preconditions
Logged-in user with 1 x T-40.00; on checkout step 1.

## Steps
1. Leave all five fields empty and click Continue. => The user stays on step 1 and each of the five fields is indicated as required.
2. Fill all five fields with three spaces each and click Continue. => The user stays on step 1 and each field is indicated as required.
3. Fill valid data, set full name to three spaces and click Continue. => The user stays on step 1 with an error for full name.
4. Repeat the previous action separately for phone, address line, city and postal code. => Each attempt stays on step 1 with an error for the blank field.
5. Restore all valid data and click Continue. => Step 2 is shown.

## Notes
Known-gap requirement (DRIFT-009, DRIFT-037). Expected to fail until the gap is closed.
