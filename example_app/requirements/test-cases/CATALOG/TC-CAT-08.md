---
id: TC-CAT-08
title: Search logic matches name, description and category case-insensitively
reqs: ["REQ-CAT-03"]
priority: high
type: functional
layer: api
mode: api
effort: M
risk: medium
grade: Case-insensitive matching across name, description and category is observable in the search API response and no listed test covers search (no impact data).
---

## Preconditions
Fixture: A(name 'Alpha Lamp', description 'desk light', category 'Home'), B(name 'Beta Cable', description 'braided LAMP cord', category 'Office'), C(name 'Gamma Mat', description 'non-slip', category 'Fitness').

## Steps
1. Search for 'lAmP'. => A and B are returned; C is not.
2. Search for 'itne'. => Only C is returned through a category substring.
3. Search for 'raided'. => Only B is returned through a description substring.
4. Search for 'zzqx7731'. => An empty result is returned.
