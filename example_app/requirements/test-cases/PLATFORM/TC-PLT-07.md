---
id: TC-PLT-07
title: Backend validation and malformed-request errors use the documented shape
reqs: ["REQ-PLT-05"]
priority: high
type: negative
layer: api
mode: api
effort: M
risk: medium
automation: ["java:GlobalExceptionHandlerWebMvcTest#shouldMapBadRequestExceptionTo400","java:GlobalExceptionHandlerWebMvcTest#shouldMapConstraintViolationTo400","java:GlobalExceptionHandlerWebMvcTest#shouldMapMethodArgumentNotValidTo400WithFieldNames"]
grade: These known-gap error shapes need real HTTP requests; the generic field-name handler test covers only a fragment of step 1 and is not linked, so that the other steps still get automated (no impact data).
---

## Preconditions
Services running. User plt05-<ts>@example.test is registered and has a token.

## Steps
1. POST /api/v1/addresses with body {} and the token. => 4xx JSON body with 'message' beginning 'Validation failed for: ' and naming the missing fields.
2. POST /api/v1/basket/items with body {"productId": and the token. => 4xx JSON body of the form {"message": ...}, with no timestamp, path or trace fields.
3. GET /api/v1/products?page=abc. => 4xx JSON body of the form {"message": ...}.
4. GET /api/v1/products?size=xyz. => 4xx JSON body of the form {"message": ...}.
5. GET /api/v1/no-such-route with the token. => 404 JSON body of the form {"message": ...}, not the framework default body.

## Notes
Known gap DRIFT-020: expected to fail until closed.
