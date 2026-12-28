---
id: TC-AUT-07
title: Each password character-class rule is enforced with its own message
reqs: ["REQ-AUT-02"]
priority: high
type: negative
layer: api
mode: api
effort: S
risk: high
grade: Each character-class rejection is a 400 response with its own message, best checked by a parameterized API test (no impact data).
---

## Preconditions
Registration validator is under test with an empty user store.

## Steps
1. Register rule1.<ts>@example.com with 'p@ssw0rd_123!' (no uppercase) => 400 with the uppercase rule message
2. Register rule2.<ts>@example.com with 'P@SSW0RD_123!' (no lowercase) => 400 with the lowercase rule message
3. Register rule3.<ts>@example.com with 'P@ssword_abc!' (no digit) => 400 with the digit rule message
4. Register rule4.<ts>@example.com with 'Passw0rd123' (no special character) => 400 with the special character rule message
5. Compare the four messages => Each is non-empty and distinct, and names the violated rule

## Notes
Exact message texts are not specified.
