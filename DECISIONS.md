# Decisions (JS coverage upgrade)

Recorded during implementation; discuss later if needed.

1. **js-parser never talks to Admin** — only POSTs to js-agent; Admin credentials only on js-agent / Playwright / java-agents from `ecommerce-demo-javascript/docker/ecommerce/.env`.
2. **Frontend identity** — `groupId=ecommerce`, `appId=frontend`, versions `0.1.0`, `0.2.0`, … (semver minor bumps as `0.N.0`).
3. **Script hashes** — use CDP `Debugger.scriptParsed.hash` (chromehash), not CRC64. CRC64 base-36 is only for method `bodyChecksum` / build finalize.
4. **CDP** — `Target.setAutoAttach` + per-target Debugger/Profiler; merge coverage from all armed sessions per test.
5. **Admin proxy** — do not revive `raw-javascript-coverage`.
6. **Toolchain** — Node 26 LTS when available via nvm; otherwise install/use 26. Prefer `tsup` over Webpack 4; axios 1.x; keep Koa.
7. **Legacy URL aliases** — keep `/agents/:appId/plugins/test2code/build` and `.../v8-coverage` paths for compatibility; map `agentId` → `appId`.
8. **instanceId** — generate nanoid per js-agent process (not `buildVersion`); send real `buildVersion`/`groupId`/`appId` on all ingest payloads.
9. **params** — join parser `string[]` to comma-separated string for Admin methods payload.
10. **Playwright** — V8 POST to js-agent; session/tests-metadata stay on Admin; `testId` = `drillTestLaunchId`.
11. **js-agent in ecommerce compose** — new service; shares `DRILL_API_KEY` / Admin URL from `.env`.
12. **Frontend package version** — set to `0.1.0` initially to match demo version schema.
13. **Method bodyChecksum** — ISO-3309 CRC64 of stripped AST JSON (UTF-8), encoded as signed base-36 (Java `Long.toString(36)` compatible). Not xxHash; not chromehash.
14. **Toolchain timing** — deliver data-ingest + ecommerce wiring first; keep Webpack temporarily if Node 26 build works; full tsup migration can follow once E2E is green.
15. **Playwright SERVICES / versions** — align with live `.env`: auth `0.1.2`, backend `0.2.1`, frontend `0.1.0`.
16. **Webpack 4 on Node 26** — set `NODE_OPTIONS=--openssl-legacy-provider` until tsup migration (OpenSSL 3 hash break).
17. **Frontend AST upload** — js-parser `--dry` in Docker build → `/drill/build-info.json`; entrypoint POSTs to js-agent on start (avoids build-time network to Admin).
18. **source-map** — pin `0.6.1` (no WASM init); 0.7 breaks under Node 26 without SourceMapConsumer.initialize.
19. **Vite maps** — `sourceMapsPath: dist/assets/` (maps sit next to hashed chunk JS); `bundlerPrefix: ../../` because Vite emits sources as `../../src/...`.
20. **source-map 0.6.1** — ATL type errors for NullableMappedPosition/toJSON are non-blocking at runtime for our usage; keep 0.6.1.
21. **Parser TS limits** — old typescript-estree can fail on some React context files; Docker/parser uses `--skip-errors` so remaining files still publish.
22. **Admin Content-Type** — must be exactly `application/json` (no charset); axios transformRequest enforces this.

## Kafka converter architecture (supersedes 1, 10, 11, 17)

23. **js-parser posts to Admin** — `PUT /api/data-ingest/{instances,methods,sourcemaps,js-asts,builds/finalize}` in that order (`X-Api-Key`). The Docker build runs `--dry --target admin` to produce `drill-ingest/` (`ingest-plan.txt` + JSON bodies); the frontend entrypoint replays it with curl against `DRILL_API_URL`. Legacy js-agent path remains behind `--target agent`.
24. **Synthetic instanceId** — `js-<groupId>-<appId>-<buildVersion>` (one per JS build), used by parser and by Playwright coverage.
25. **sourcemapHash** — CRC64 signed base-36 of `JSON.stringify(sourcemap)`; `scriptHash` = chromehash of the bundle (= CDP `Debugger.scriptParsed.hash`).
26. **Playwright** — `js-coverage.js` POSTs V8 coverage + script hashes to Admin `/api/data-ingest/unconverted-coverage` (`DRILL_API_URL`, `DRILL_API_KEY`); session/tests-metadata unchanged.
27. **Compose** — `js-agent` service became `js-converter` (Kafka consumer, no HTTP port). `docker/drill4j` has single-node KRaft Kafka (`kafka:9092` internal, `host.docker.internal:29092` external), topic init (`drill-raw-data`, `js-unconverted-coverage`), Admin on `DRILL_RAW_DATA_QUEUE_TYPE=KAFKA`.
28. **FE build identity sidecar** — js-parser always writes `drill-build-info-<groupId>-<appId>.json` (`groupId`, `appId`, `buildVersion`, `commitSha`, synthetic `instanceId`) into `output.buildInfoDir` / `--build-info-dir` (ecommerce: `dist`). Nginx serves it with `Cache-Control: no-store`. Playwright resolves identity relative to `E2E_BASE_URL` (SPA base path); if fetch fails, coverage upload is skipped and logged — tests are not failed.
