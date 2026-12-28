# Area AUTH (auth service and web sign-in)

### REQ-AUT-01 Separate in-memory auth service
- **Statement:** Authentication shall be provided by a separately deployed `auth` service that stores users in memory.
- **Acceptance:**
  - `auth` runs as its own process (port 8081, `SERVER_PORT`); a restart removes all users.
- **Source:** FR-7.1, NFR-8
- **Layers:** integration
- **Status:** implemented
- **Drift:** DRIFT-018

### REQ-AUT-02 Sign-up API
- **Statement:** The auth service shall register a new user from email and password.
- **Acceptance:**
  - Valid input returns 201 with `userId`, `email`, `token`; the response also sets an `access_token` cookie.
  - Blank or missing email: 400 `VALIDATION_ERROR` "Email is required"; malformed email: 400 "Email must be valid"; blank password: 400 "Password is required".
  - Password policy: at least 8 characters with an uppercase, a lowercase, a digit and a special character; each violated rule returns 400 with its message; `P@ssw0rd_123!` is accepted.
  - Email is trimmed and lower-cased; uniqueness is case-insensitive; a duplicate returns 409 `CONFLICT`.
- **Source:** FR-7.2, C11
- **Layers:** unit, api, e2e
- **Status:** implemented
- **Drift:** DRIFT-028, DRIFT-037

### REQ-AUT-03 Sign-in API
- **Statement:** The auth service shall sign in an existing user and issue a JWT.
- **Acceptance:**
  - Correct credentials return 200 with `userId`, `email`, `token`; email matching is case-insensitive.
  - Wrong password and unknown email return the same 400 "Invalid email or password".
- **Source:** FR-7.3
- **Layers:** unit, api, e2e
- **Status:** implemented
- **Drift:** DRIFT-028, DRIFT-037

### REQ-AUT-04 JWT contents
- **Statement:** Sessions shall be HS256 JWTs identifying the user.
- **Acceptance:**
  - Claims: `userId`, `email`, `sub` = email, `iat`, `exp`; default lifetime 86400 s, overridable by `AUTH_JWT_TTL_SECONDS`.
  - The `access_token` cookie max-age equals the token lifetime.
- **Source:** FR-7.4
- **Layers:** unit
- **Status:** known-gap
- **Drift:** DRIFT-028

### REQ-AUT-05 Token verification
- **Statement:** The auth service shall verify a token for the backend.
- **Acceptance:**
  - `POST /auth/verify` with a valid Bearer token returns 200 `{userId, email}`.
  - No header: 401 "Missing Authorization header"; non-Bearer header: 401 "Authorization header must be a Bearer token"; tampered or expired token: 401 "Invalid or expired token".
- **Source:** FR-7.3
- **Layers:** unit, api
- **Status:** implemented
- **Drift:** DRIFT-037

### REQ-AUT-06 Web sign-up and sign-in
- **Statement:** The web app shall provide sign-up and sign-in forms.
- **Acceptance:**
  - Email (type email) and Password are required; the forms link to each other.
  - Valid sign-in stores the `access_token` cookie, shows the email in the header and goes to the originally requested path, else `/products`.
  - Sign-up signs the user in and goes to `/products`; a duplicate email or invalid credentials show the server message and stay on the form.
- **Source:** FR-7.2, FR-7.3, FR-7.4, E2E-002, E2E-003
- **Layers:** e2e
- **Status:** implemented
- **Drift:** DRIFT-028

### REQ-AUT-07 Sign out
- **Statement:** The user shall be able to sign out.
- **Acceptance:**
  - Sign out deletes the cookie, the header shows "Sign in" and the basket view is cleared.
- **Source:** FR-7.4
- **Layers:** e2e
- **Status:** known-gap
- **Drift:** DRIFT-004

### REQ-AUT-08 Route protection
- **Statement:** Protected routes shall redirect signed-out users to sign-in.
- **Acceptance:**
  - `/basket`, `/checkout`, `/checkout/success/:id`, `/account`, `/wishlist` redirect to `/signin` and return to the origin after sign-in.
  - An expired or rejected token (401) signs the user out and redirects.
- **Source:** FR-7.5, E2E-016
- **Layers:** e2e
- **Status:** known-gap
- **Drift:** DRIFT-019

### REQ-AUT-09 Backend authentication
- **Statement:** The backend shall authenticate every protected request with a Bearer token verified by the auth service.
- **Acceptance:**
  - Frontend attaches `Authorization: Bearer <token>`.
  - Messages: "Missing Authorization header", "Authorization header must be a Bearer token", "Invalid or expired token" (all 401).
  - When the auth service is unreachable or answers 5xx, the backend returns 503 "Auth service unavailable".
  - CORS preflight `OPTIONS` is not authenticated.
- **Source:** FR-7.3, FR-7.5, NFR-5
- **Layers:** unit, api, integration
- **Status:** known-gap
- **Drift:** DRIFT-020, DRIFT-037
