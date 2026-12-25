# Area MOBILE (planned: next iteration, with Mobitru device cloud)

Mobile is **in scope for the demo roadmap**, not removed. It is verified on real devices through Mobitru in the next iteration (see `IMPLEMENTATION_PLAN.md`, Phase 10). Until then these requirements stay `planned` and carry no test cases in the baseline.

### REQ-MOB-01 Core flow parity
- **Statement:** The iOS and Android app shall support the same core business flow as web: browse products, manage basket, checkout with COD, view confirmation.
- **Acceptance:**
  - The flow of REQ-CAT-01, REQ-BSK-02..04, REQ-CHK-01..11 and REQ-ORD-01 can be completed on a device against the same backend.
- **Source:** FR-10
- **Layers:** e2e (device), manual
- **Status:** planned
- **Drift:** DRIFT-033

### REQ-MOB-02 Extended flow parity
- **Statement:** The mobile app shall support the extended flows (reorder, change password, wishlist) as web does.
- **Acceptance:** per the "Mobile parity checklist" in `docs/user-flows.md`; each item moves from "planned" to "implemented" when its test passes on a device.
- **Source:** user-flow 11, 13, 14
- **Layers:** e2e (device), manual
- **Status:** planned
- **Drift:** DRIFT-033

### REQ-MOB-03 Shared codebase
- **Statement:** The mobile app shall support iOS and Android from one shared codebase.
- **Acceptance:** one React Native project builds both platforms.
- **Source:** NFR-1
- **Layers:** manual
- **Status:** planned
- **Drift:** DRIFT-033
