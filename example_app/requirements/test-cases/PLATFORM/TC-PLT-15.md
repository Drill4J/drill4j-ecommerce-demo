---
id: TC-PLT-15
title: Both services publish a complete OpenAPI document matching the API reference
reqs: ["REQ-PLT-08"]
priority: medium
type: functional
layer: api
mode: api
effort: L
risk: low
grade: Both OpenAPI documents can be fetched and compared with the mappings and API reference, although full completeness is a known gap and a larger check (no impact data).
---

## Preconditions
Backend and auth running. Source controllers and docs/api-reference.md are available.

## Steps
1. GET http://localhost:8080/v3/api-docs. => 200 with a JSON document containing 'openapi' and 'paths'.
2. GET http://localhost:8081/v3/api-docs. => 200 with a JSON document containing 'openapi' and 'paths'.
3. Compare each document's method and path pairs with that service's controller mappings. => Every endpoint is listed.
4. Compare both documents with docs/api-reference.md for methods, paths, parameters, bodies and status codes. => There are no missing, extra or conflicting entries.

## Notes
Known gaps DRIFT-022 and DRIFT-017: expected to fail until closed.
