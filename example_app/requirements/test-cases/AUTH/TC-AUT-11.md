---
id: TC-AUT-11
title: JWT uses HS256 with the required claims and default lifetime
reqs: ["REQ-AUT-04"]
priority: high
type: functional
layer: api
mode: api
effort: M
risk: high
grade: JWT header, claims, lifetime and signature can be asserted deterministically in an integration test; REQ-AUT-04 is a known gap, so the target behaviour may currently fail (no impact data).
---

## Preconditions
AUTH_JWT_TTL_SECONDS is unset. Token issuer is under test with a test secret.

## Steps
1. Issue a token for userId 'u-1001' and email jwt.<ts>@example.com => A three-part JWT is returned
2. Decode the header => alg is HS256
3. Decode the payload => userId is 'u-1001', and email and sub both equal jwt.<ts>@example.com
4. Check iat and exp => Both are present and exp - iat equals 86400
5. Verify the signature with the test secret => Signature is valid

## Notes
REQ-AUT-04 is a known gap. Expected to fail until the gap is closed.
