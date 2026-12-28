---
id: TC-CAT-17
title: Empty filtered result shows 'No products found.'
reqs: ["REQ-CAT-04"]
priority: medium
type: negative
layer: e2e
mode: playwright
effort: S
risk: low
grade: The 'No products found.' message and its removal are visible only in the UI (REQ-CAT-04 known gap).
---

## Preconditions
Seed catalog is loaded.

## Steps
1. Open http://localhost and click the 'Gaming' button. => 4 Gaming cards are shown.
2. Search for 'zzqx7731'. => No cards are shown and the text 'No products found.' is visible.
3. Clear the search and submit. => The 'No products found.' text disappears and product cards are shown.

## Notes
Known-gap requirement (DRIFT-011): tests the target behaviour and is expected to fail until the gap is closed.
