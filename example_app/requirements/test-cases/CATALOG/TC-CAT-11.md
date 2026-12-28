---
id: TC-CAT-11
title: Search combines with category and pagination
reqs: ["REQ-CAT-03"]
priority: high
type: integration
layer: api
mode: api
effort: M
risk: medium
grade: No existing test combines search, category and pagination with the total-count header.
---

## Preconditions
Test fixture: 12 'Audio' products with 'Pro' in the name, 3 'Audio' products without 'pro' in any field, 5 'Office' products with 'Pro' in the name.

## Steps
1. Send GET {API}/products?search=pro&category=Audio&page=0&size=8. => 8 products, all Audio and containing 'Pro'; X-Total-Count is 12.
2. Send the same request with page=1. => The remaining 4 matching Audio products, with no ids repeated from page 0.
3. Send GET {API}/products?search=zzqx7731&category=Audio. => 200 with an empty list.
