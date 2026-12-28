---
id: TC-PLT-18
title: Critical logic has unit and API tests, Drill4J coverage and a gate threshold
reqs: ["REQ-PLT-10"]
priority: high
type: functional
layer: manual
mode: manual-exploratory
effort: L
risk: medium
grade: Auditing test mapping, the Drill4J report and gate failure spans several tools and is a known gap (no impact data).
---

## Preconditions
Test suites, the Drill4J stack, the quality gate configuration and implementation plan Phase 6 are available.

## Steps
1. Run the unit and API test suites. => All tests run and report results.
2. Map tests to basket operations, order creation, auth and authorization. => Each area has both unit and API tests, including at least one negative path at each level.
3. Open the Drill4J coverage report for the run. => Non-zero coverage is reported for backend and auth critical classes.
4. Compare the quality gate configuration with Phase 6 of the plan. => A numeric coverage threshold is set and matches the plan.
5. Evaluate the gate with a coverage result below the threshold. => The gate fails.

## Notes
Known gaps DRIFT-027 and DRIFT-037: expected to fail until closed.
