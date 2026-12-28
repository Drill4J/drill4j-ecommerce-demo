---
id: TC-PLT-01
title: backend, auth and frontend build as separate feature-organised modules
reqs: ["REQ-PLT-01"]
priority: medium
type: functional
layer: manual
mode: manual-exploratory
effort: M
risk: low
grade: Isolated module builds and source layout need repository and build inspection, which the smoke context-load tests do not verify (no impact data).
---

## Preconditions
Clean checkout with the documented JDK, Node and build tools installed.

## Steps
1. Run the documented build command inside the backend module only. => The build succeeds without first building auth or frontend, and its build file declares Spring Boot.
2. Run the documented build command inside the auth module only. => The build succeeds without first building backend or frontend, and its build file declares Spring Boot.
3. Run the documented install and build commands inside the frontend module only. => The build succeeds, and package.json declares React.
4. Inspect the source directory layout of all three modules. => Code is grouped by feature, such as products, basket, orders and authentication.
