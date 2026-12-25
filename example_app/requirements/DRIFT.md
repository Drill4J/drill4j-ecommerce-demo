# Drift register

Every mismatch between requirements, application and tests found in the baseline analysis (2026-12-26), merged into themes.
Raw findings with evidence (file:line): `drift-analysis/ui.md` (UI-Dxx), `drift-analysis/api.md` (API-Dxx), `drift-analysis/tests.md` (TST-Dxx).
Requirements that are affected carry `**Drift:** DRIFT-nnn` in `catalog/*.md`.

Rule (implementation plan D4): **every item is resolved at its root** - application defect: fix the app; requirement or document wrong: fix the requirement or document; test wrong or missing: fix or add the test. An item is `resolved` only with the fix commit id next to it.

Owners: **BA** requirement/doc, **DEV** application code, **TEST** test code. Severity: H blocks a trustworthy baseline, M should be fixed, L cleanup.
Decisions already taken: mobile stays in scope as `planned` for the Mobitru iteration (DRIFT-033); API default page size becomes 8 (DRIFT-010); order, address and wishlist behaviour is documented as it is unless stated otherwise.

| ID | Kind | Owner | Sev | Source ids | Problem | Planned resolution | State |
|---|---|---|---|---|---|---|---|
| DRIFT-001 | C | BA | H | UI-D25, API-D45 | `requirements/README.md` lists authentication, account management and promotions as out of scope, and omits the `auth` component; contradicts FR-7, FR-9 and flows 7-14 | Rewrite README scope and component list | open |
| DRIFT-002 | B | BA | H | UI-D18, UI-D19, UI-D21, API-D08, API-D23, API-D28, API-D29, API-D30, API-D36, API-D37, TST-D23, TST-D32 (part) | Implemented features have no requirements: search, category filter, stock limits, promo, delivery fee, minimum order, saved addresses, cancel, reorder, wishlist, change password, featured, unknown-route redirect, address resolution rules, order list ordering, in-memory state | Covered by `catalog/*.md`; legacy FR-1..10 map to REQ ids via `Source:` fields; add a legacy-to-REQ table to `requirements/README.md` | open |
| DRIFT-003 | D | BA | M | UI-D33, API-D12, API-D24, API-D25, API-D26, API-D27, API-D57, API-D58 | Business rule values appear only in code: promo codes, fee table, free-delivery threshold, 25.00 minimum (on payable total incl. fee), 24 h cancel window | Values written into REQ-CHK-07, 08, 10 and REQ-ORD-03; flow texts updated | open |
| DRIFT-004 | A | DEV | H | UI-D01 | Basket context loads once at app mount: stale after sign-in, previous user's basket stays after sign-out | Reload on sign-in, clear on sign-out (REQ-BSK-07, REQ-AUT-07) | open |
| DRIFT-005 | A | DEV | H | UI-D02 | Basket add/update/remove failures are swallowed in `void` promises; stock rejections invisible | Catch and show messages (REQ-BSK-08, REQ-CAT-05, REQ-PRD-02) | open |
| DRIFT-006 | A | DEV | H | API-D04, API-D05, API-D06, TST-D13 | Stock limit not enforced on PATCH, merged POST, place-order quantity and preview | Enforce in `BasketService`/`OrderService` (REQ-BSK-06, REQ-CHK-05, REQ-CHK-11); tests in DRIFT-037 | open |
| DRIFT-007 | A | BA | M | UI-D03, TST-D26 (part) | FR-5 lists 4 steps, UI has 3 with Place order on the review step | Requirement states 3 steps (REQ-CHK-01) | open |
| DRIFT-008 | A | DEV | M | UI-D05, UI-D23 | Confirmation lacks items/shipping summary and a COD message; "View" on any order says "Order confirmed" | Add summary and COD text; neutral heading for non-fresh orders (REQ-ORD-01) | open |
| DRIFT-009 | D | BA | M | UI-D04, UI-D16, UI-D32, UI-D34, API-D20 | Vague or unpinned wording: app title, welcome text, stock status, payment label/enum display, required-field validation (client whitespace, no field-level messages) | Exact texts and rules in REQ-HOME-01, REQ-CHK-02, REQ-CHK-04; client trims and blocks whitespace-only | open |
| DRIFT-010 | A | DEV | H | UI-D11, API-D18, API-D59, TST-D01, TST-D28 | Pagination: controls always shown, last-page detection by `returned < 8` (full last page leaves Next enabled), API default size 10 vs 8, no total count | API default 8 and `X-Total-Count`; UI uses it (REQ-CAT-02); add tests | open |
| DRIFT-011 | A | DEV | M | UI-D10 | Category buttons hard-coded; extra client-side filtering of a server page | Derive categories from API data; server-side filtering only (REQ-CAT-04) | open |
| DRIFT-012 | A | DEV | M | UI-D12, UI-D08 (part) | Add / Move to basket stay enabled for out-of-stock products | Disable and label (REQ-PRD-02, REQ-WSH-04) | open |
| DRIFT-013 | A | DEV | H | UI-D09 | Place order sends the typed promo text, not the applied code; charged total can differ from displayed | Send last applied code (REQ-CHK-07) | open |
| DRIFT-014 | A | DEV | M | UI-D06 | A failed cancel/reorder replaces the whole orders list with the error | Separate action error from list-load error (REQ-ACC-01, REQ-ORD-03) | open |
| DRIFT-015 | B | DEV | H | UI-D17 | Hidden 6-8 s checkout delay with CPU burn, `document.readyState` override and fake "Authorizing payment method..." text | Remove (REQ-CHK-11); also removes the main e2e timing hack and test timeouts | open |
| DRIFT-016 | B | DEV | L | UI-D24 | Checkout flashes "Your basket is empty" while the basket loads and after placement | Respect `loading` (REQ-CHK-01) | open |
| DRIFT-017 | C | BA | H | API-D39, API-D40, API-D41, API-D42, API-D43, API-D44, API-D48 | `docs/api-reference.md` covers about a third of the API; missing auth, featured, query params, orders list/cancel/reorder, addresses, wishlist, promo/fee fields, 401 and error shapes, Bearer requirement | Regenerate from the OpenAPI document (DRIFT-022) and hand-check | open |
| DRIFT-018 | C | BA | M | API-D46 | `docs/setup-guide.md` never starts `auth`, lists no env vars | Update (REQ-PLT-02, REQ-AUT-01) | open |
| DRIFT-019 | A | DEV | M | UI-D15 | `isAuthenticated` is "cookie exists"; expired/invalid JWT renders protected pages with raw API errors | Check expiry; treat any 401 as sign-out + redirect (REQ-AUT-08) | open |
| DRIFT-020 | A | DEV | H | API-D16, API-D17, API-D35, API-D50 | Auth down gives 500; auth 5xx gives 401; malformed JSON and type mismatches return Spring default bodies; two error shapes undocumented | Handlers for all cases, 503 for auth outage, shapes documented (REQ-PLT-05, REQ-AUT-09) | open |
| DRIFT-021 | A | DEV | M | API-D01, API-D53 | No logging at all (NFR-7) | Structured JSON events (REQ-PLT-07) | open |
| DRIFT-022 | A | DEV | M | API-D02 | No OpenAPI (NFR-6) | Add springdoc to backend and auth (REQ-PLT-08) | open |
| DRIFT-023 | A | DEV | L | API-D15 | JWT secret has a committed fallback and the service starts silently with it | Keep dev default, log a warning when used (REQ-PLT-04) | open |
| DRIFT-024 | A | DEV | M | API-D07 | Reorder applies line by line; a failing line leaves the basket half-applied | Validate all, then apply (REQ-ORD-04) | open |
| DRIFT-025 | A | BA | M | UI-D07, UI-D26 (checklist), API-D09, API-D10, API-D32 | Flow 9 promises edit, set-default and "delete clears default"; neither API nor UI has edit/set-default; delete promotes another address | Flow and parity checklist reduced to create/list/delete/select; promotion rule documented (REQ-ACC-02) | open |
| DRIFT-026 | D | BA | M | UI-D08, UI-D20, API-D11, API-D31, API-D56, TST-D21 | Wishlist rules left open: out-of-stock handling, duplicates, move-to-basket (no endpoint, not atomic), add only from details | Pinned in REQ-WSH-02..04 | open |
| DRIFT-027 | D | BA | M | UI-D30, UI-D31, API-D03, API-D49, API-D51, API-D52, API-D54, TST-D11 | NFR-2, 3, 4, 5, 6 not measurable as written (timings, "clear", "near", transactional, validation list, test threshold) | Rewritten as measurable acceptance in REQ-PLT-06, 09, 10, 11 | open |
| DRIFT-028 | B | BA | M | UI-D14, UI-D22, UI-D29, API-D13, API-D14, API-D21, API-D33, API-D34, API-D38, API-D55 | Auth rules undocumented: email normalization, sign-in failure is 400, JWT claims and TTL, cookie issued by auth (not HttpOnly, hard-coded max-age), password-change signs out without a message, post-signup landing | Documented in REQ-AUT-02..04, 06 and REQ-ACC-03; cookie max-age follows TTL (small DEV change) and a success message after password change (small DEV change) | open |
| DRIFT-029 | A | BA | L | UI-D13, TST-D25 | E2E plan and FR-4 expect Increase/Decrease controls; UI has a numeric field and Remove | Requirement and plan state the numeric field (REQ-BSK-03); test aligned | open |
| DRIFT-030 | C | BA | L | UI-D27 | Plan recommends `data-testid`; frontend has none | Plan states the locator policy: role, label and text locators; no `data-testid` required | open |
| DRIFT-031 | T3 | TEST | M | TST-D41, TST-D42 | E2E tests silently rely on seed data and rules (p-1001 at 24.99, minimum 25.00, fees, SAVE10, Gaming = 4) | One backend test asserts the data contract (REQ-CAT-06); e2e reads from it | open |
| DRIFT-032 | T3 | TEST | M | TST-D24 | Home tests assert exactly 8 featured cards; requirement says at least 4 | Assert `>= 4` | open |
| DRIFT-033 | B | BA | L | UI-D28, API-D47, TST-D10 | FR-10 / mobile has no tests and the parity checklist is inconsistent | **Not descoped:** REQ-MOB-01..03 `planned` for the Mobitru iteration; checklist wording fixed; no baseline tests | open |
| DRIFT-034 | T3 | TEST | H | TST-D27, TST-D29, UI-D26 (flows without FR numbers) | `TC-from-REQ.md` and `e2e-test-plan.md` are stale; three ID schemes (`E2E-xxx`, `Cn`, none); no machine-readable requirement or TMS id on tests | Both documents regenerated from the catalog by the Test Designer (Phase 3); TMS id annotation in Phase 4 | open |
| DRIFT-035 | T4 | TEST | H | TST-D33, TST-D34, TST-D35, TST-D36, TST-D37, TST-D43, TST-D44 | Racy or weak e2e tests: C1 filter race, C2 click before details render and conditional quantity, helper does not await the add response, scoping half of E2E-015 vacuous, regex assertions, weak E2E-003/004 | Rewrite with auto-retrying assertions and value assertions | open |
| DRIFT-036 | T1 | TEST | M | TST-D07, TST-D08, TST-D09, TST-D22, TST-D25 (part), TST-D26 (part), TST-D12 (e2e part) | Missing or merged e2e coverage: details fields, FR-5.2..6 values, subtotal/count values, merged E2E-009..013, continue shopping, filter clear | Split E2E-009..013 and strengthen; new tests in Phase 4 | open |
| DRIFT-037 | T1 | TEST | H | TST-D02, TST-D03, TST-D04, TST-D05, TST-D06, TST-D11 (part), TST-D12, TST-D14, TST-D15, TST-D16, TST-D17, TST-D18, TST-D19, TST-D20, TST-D21 (part), TST-D13 (tests) | No API or unit tests for: products API, 401 paths and interceptor, auth negative paths, shipping validation, user scoping, promo/fee/minimum boundaries, address, cancel, reorder, password policy, wishlist, stock rules, CORS preflight | Add API (WebMvc) and unit tests per requirement | open |
| DRIFT-038 | T4 | TEST | M | TST-D30, TST-D31, TST-D32 (part), TST-D38, TST-D39, TST-D40 | Java test quality: shared principal and order dependence, duplicates, mock-asserting tests, wrong layer tags (`@SpringBootTest` tagged `unit`), boundary name mismatch | Fix and retag so unit/API/integration metrics are right | open |

## Not drift (kept for traceability)
API-D19 (FR-8 endpoints all exist), API-D22 (CORS and preflight meet NFR-5).

## Resolution order
1. DEV defects that change app behaviour (DRIFT-004, 005, 006, 010, 011, 012, 013, 014, 015, 016, 019, 020, 021, 022, 023, 024) - each its own commit.
2. BA documents (DRIFT-001, 002, 003, 007, 009, 017, 018, 025-030, 033) - after step 1, so documents describe the fixed behaviour.
3. TEST (DRIFT-031, 032, 034-038), then the full suites green.
