---
id: TC-ACC-07
title: Create, list and delete an address through the API
reqs: ["REQ-ACC-02"]
priority: critical
type: functional
layer: api
mode: api
effort: M
risk: high
automation: ["java:AddressControllerWebMvcTest#createAddressShouldReturnCreatedPayload","java:AddressControllerWebMvcTest#listAddressesShouldReturnPayload","java:AddressServiceTest#createShouldPersistAddressForUser","java:AddressServiceTest#listShouldReturnAddressesForUser"]
grade: The create, list and delete status codes and payloads sit at the HTTP boundary, and the existing tests name only create and list (per-user data; no impact data).
---

## Preconditions
New user acc02.crud.{ts}@example.com with a valid token and no addresses.

## Steps
1. Create an address: fullName 'Ann Test', street '1 Main St', city 'Springfield', postalCode '12345', country 'US' => 201; the body contains a non-empty id and isDefault=true
2. List addresses => 200; exactly one address with that id and the five submitted values
3. Delete the address by its id => 204
4. List addresses => 200; the list is empty
5. Delete the same id again => 404
