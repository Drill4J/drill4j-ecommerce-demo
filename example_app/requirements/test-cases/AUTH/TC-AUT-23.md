---
id: TC-AUT-23
title: Frontend attaches the Bearer token to protected requests
reqs: ["REQ-AUT-09"]
priority: critical
type: integration
layer: e2e
mode: playwright
effort: M
risk: high
grade: The header the frontend sends can be captured by intercepting browser requests, with REQ-AUT-09 currently a known gap (no impact data).
---

## Preconditions
User bear.<ts>@example.com exists. Network capture is enabled.

## Steps
1. Sign in as bear.<ts>@example.com => The sign-in response returns a token
2. Open /basket => A request to the backend basket endpoint is captured
3. Inspect its Authorization header => It is exactly 'Bearer <token from sign-in>'
4. Inspect the response status => 200

## Notes
REQ-AUT-09 is a known gap. This case may fail until the gap is closed.
