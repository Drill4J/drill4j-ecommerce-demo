# Area PLATFORM (non-functional requirements)

### REQ-PLT-01 Technology and structure
- **Statement:** Backend and auth shall be Spring Boot services, the web frontend React; code is organised by feature.
- **Acceptance:** `backend`, `auth`, `frontend` are separate buildable modules.
- **Source:** NFR-1, NFR-6
- **Layers:** manual
- **Status:** implemented
- **Drift:** -

### REQ-PLT-02 Setup and independent runs
- **Statement:** Each app shall document setup, required environment variables and run commands, and run independently.
- **Acceptance:**
  - Docs list `AUTH_BASE_URL`, `AUTH_JWT_SECRET`, `AUTH_JWT_TTL_SECONDS`, `CORS_ALLOWED_ORIGINS`, `SERVER_PORT`.
  - The setup guide includes starting `auth` before protected backend calls.
- **Source:** NFR-8
- **Layers:** manual
- **Status:** deviation
- **Drift:** DRIFT-018

### REQ-PLT-03 CORS
- **Statement:** The services shall allow the intended frontend origins.
- **Acceptance:**
  - Origins come from `CORS_ALLOWED_ORIGINS` (default `http://localhost:5173`, `http://127.0.0.1:5173`); methods GET, POST, PATCH, DELETE, OPTIONS on `/api/v1/**`.
  - A preflight to a protected endpoint succeeds without authentication.
- **Source:** NFR-5
- **Layers:** integration
- **Status:** implemented
- **Drift:** DRIFT-037

### REQ-PLT-04 Secrets
- **Statement:** The JWT signing secret shall be provided by environment variable.
- **Acceptance:**
  - `AUTH_JWT_SECRET` overrides the secret; a development default may exist but the service logs a warning when it is used.
- **Source:** NFR-5
- **Layers:** unit
- **Status:** deviation
- **Drift:** DRIFT-023

### REQ-PLT-05 Error contracts
- **Statement:** Every error response shall use a documented JSON shape.
- **Acceptance:**
  - Backend: `{"message": ...}`; auth: `{"code": ..., "message": ...}`; validation: `Validation failed for: <fields>`.
  - Malformed JSON, non-numeric `page`/`size`, unmatched routes and unexpected exceptions use the same shapes (no framework default body).
  - Unknown product, basket item, order, address, wishlist item return 404.
- **Source:** NFR-3, NFR-5
- **Layers:** api
- **Status:** deviation
- **Drift:** DRIFT-020

### REQ-PLT-06 Atomic order creation
- **Statement:** Order creation shall be all-or-nothing.
- **Acceptance:**
  - All validation precedes persistence; a rejected request leaves orders and basket unchanged; creation and basket clearing are not interleaved by concurrent requests of the same user.
- **Source:** NFR-3
- **Layers:** unit, integration
- **Status:** deviation
- **Drift:** DRIFT-027

### REQ-PLT-07 Structured logging
- **Statement:** The backend shall emit structured logs for key business events.
- **Acceptance:**
  - JSON log lines with fields `event`, `userId` and, where known, `orderId` for `basket.updated`, `checkout.attempted`, `order.placed`.
- **Source:** NFR-7
- **Layers:** integration
- **Status:** deviation
- **Drift:** DRIFT-021

### REQ-PLT-08 API contract
- **Statement:** Both services shall publish an OpenAPI description.
- **Acceptance:**
  - `GET /v3/api-docs` returns an OpenAPI document listing every endpoint of the service.
  - `docs/api-reference.md` matches it.
- **Source:** NFR-6
- **Layers:** api
- **Status:** deviation
- **Drift:** DRIFT-022, DRIFT-017

### REQ-PLT-09 Performance targets
- **Statement:** The local system shall meet MVP response targets.
- **Acceptance:**
  - `GET /products` p95 < 500 ms over 20 warm requests against the 39-product seed.
  - After a basket update the UI reflects the server result within 300 ms (p95) of the API response.
- **Source:** NFR-2
- **Layers:** api, e2e
- **Status:** deviation
- **Drift:** DRIFT-027

### REQ-PLT-10 Automated test coverage
- **Statement:** Critical logic shall be covered by automated tests, with coverage measured by Drill4J.
- **Acceptance:**
  - Basket operations, order creation, auth and authorization have unit and API tests (including negative paths).
  - A coverage threshold is set in the quality gate (defined in the implementation plan, Phase 6).
- **Source:** NFR-6
- **Layers:** unit, api
- **Status:** deviation
- **Drift:** DRIFT-027, DRIFT-037

### REQ-PLT-11 Form errors are visible
- **Statement:** Forms shall show validation and server errors next to the form.
- **Acceptance:**
  - Each form (sign-in, sign-up, checkout, address, password) renders its error text inside the form container.
- **Source:** NFR-4
- **Layers:** e2e
- **Status:** deviation
- **Drift:** DRIFT-027

### REQ-PLT-12 In-memory state
- **Statement:** All application state shall be in memory.
- **Acceptance:**
  - Restarting a service removes its users, baskets, orders, addresses and wishlists (a restart is the reset between clean runs).
- **Source:** FR-7.1, code-only
- **Layers:** manual
- **Status:** implemented
- **Drift:** DRIFT-002
