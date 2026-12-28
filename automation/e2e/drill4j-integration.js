import path from 'path';
import dotenv from 'dotenv';
import { writeFileSync, readFileSync, existsSync } from 'fs';
import { fileURLToPath } from 'url';
import { randomUUID, createHash } from 'crypto';
import { test as baseTest, request as baseRequest } from '@playwright/test';
import { ReportingApi } from '@reportportal/agent-js-playwright';
import { createJsCoverageCollector, fetchDrillBuildInfo } from './js-coverage.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '.env') });
dotenv.config({ path: path.resolve(__dirname, '../../docker/ecommerce/.env') });

const configuredDrillApiUrl =
  process.env.DRILL_API_URL?.trim() || 'http://localhost:8090/api';
const DRILL_API_URL = configuredDrillApiUrl.replace(
  'http://host.docker.internal:8090/api',
  'http://localhost:8090/api'
);
const DRILL_API_KEY = process.env.DRILL_API_KEY?.trim();
const DRILL_GROUP_ID = process.env.DRILL_GROUP_ID?.trim() || 'ecommerce';
const DRILL_APP_ID_FRONTEND = process.env.DRILL_APP_ID_FRONTEND?.trim() || 'frontend';
const E2E_BASE_URL = process.env.E2E_BASE_URL?.trim() || 'http://localhost';
const DRILL_DASHBOARD_BASE_URL =
  process.env.DRILL_DASHBOARD_BASE_URL?.trim() || 'http://localhost:8091';
const DRILL_BUILD_VERSION_AUTH =
  process.env.DRILL_BUILD_VERSION_AUTH?.trim() ||
  process.env.DRILL_BUILD_VERSION?.trim() ||
  '0.1.2';
const DRILL_BUILD_VERSION_BACKEND =
  process.env.DRILL_BUILD_VERSION_BACKEND?.trim() ||
  process.env.DRILL_BUILD_VERSION?.trim() ||
  '0.2.1';

// --- TMS traceability -------------------------------------------------------------------------------------------
// Every test must carry one or more annotations { type: 'tms', description: '<TC key>' } (the key is created in git by the Test Case Writer).
// The first key is the primary one: it is reported to Report Portal as testCaseId and sent to Drill4J in
// details.metadata.reportPortalTms; all keys go to details.metadata.tmsCases. If TMS_MAP_FILE points at df/.state/tms-map.json
// (written by tms-sync), keys are resolved to RP case ids; a key missing from the map fails the test loudly.
const TMS_MAP_FILE = process.env.TMS_MAP_FILE?.trim();
const TMS_SYSTEM = { system: 'report-portal', project: process.env.RP_PROJECT?.trim() || 'default_personal', url: process.env.RP_ENDPOINT?.trim() || 'http://localhost:8585/api/v2' };
let tmsMapCache;
function tmsMap() {
  if (tmsMapCache !== undefined) return tmsMapCache;
  if (!TMS_MAP_FILE) return (tmsMapCache = null);
  const file = path.resolve(process.cwd(), TMS_MAP_FILE);
  if (!existsSync(file)) throw new Error(`TMS_MAP_FILE ${file} does not exist (run df/scripts/tms-sync.mjs)`);
  return (tmsMapCache = JSON.parse(readFileSync(file, 'utf8')).cases || {});
}
export function getTmsKeys(testInfo) {
  return testInfo.annotations.filter((a) => a.type === 'tms' && a.description).map((a) => a.description.trim());
}
function buildTmsMetadata(testInfo) {
  const keys = getTmsKeys(testInfo);
  if (keys.length === 0) {
    throw new Error(`Test "${testInfo.title}" has no { type: 'tms', description: '<TC key>' } annotation (traceability is mandatory)`);
  }
  const map = tmsMap();
  const cases = keys.map((key) => {
    const rp = map?.[key];
    if (map && !rp) throw new Error(`TC key ${key} (test "${testInfo.title}") is not in the TMS map; run tms-sync`);
    return { key, ...(rp ? { id: rp.id, displayId: rp.displayId, reqs: rp.reqs || [] } : {}) };
  });
  // the (requirement, test case) pairs this test evidences: every requirement of every linked case
  const pairs = cases.flatMap((c) => (c.reqs || []).map((req) => ({ req, key: c.key })));
  return { ...TMS_SYSTEM, ...cases[0], name: testInfo.title, cases, pairs };
}

/** Frontend version for dashboard links; filled after drill-build-info fetch (or left unknown). */
let frontendBuildVersionForDashboard = 'unknown';

function buildServicesList(frontendBuildVersion) {
  return [
    `ecommerce:backend:${DRILL_BUILD_VERSION_BACKEND}`,
    `ecommerce:auth:${DRILL_BUILD_VERSION_AUTH}`,
    `ecommerce:frontend:${frontendBuildVersion}`,
  ];
}

let SERVICES = buildServicesList(frontendBuildVersionForDashboard);

const originalNewContext = baseRequest.newContext.bind(baseRequest);
const SESSION_ID_FILE = path.resolve(__dirname, '.drill-session-id');

if (!process.env.DRILL_SESSION_ID?.trim()) {
  process.env.DRILL_SESSION_ID = randomUUID();
  try {
    // Persist for globalTeardown (separate process from workers)
    writeFileSync(SESSION_ID_FILE, process.env.DRILL_SESSION_ID, 'utf8');
  } catch (e) {
    console.warn('Drill4J: could not persist session id:', e?.message || e);
  }
  if (DRILL_API_KEY) {
    (async () => {
      let frontendIdentity = null;
      try {
        frontendIdentity = await fetchDrillBuildInfo(
          E2E_BASE_URL,
          DRILL_GROUP_ID,
          DRILL_APP_ID_FRONTEND,
        );
        frontendBuildVersionForDashboard = frontendIdentity.buildVersion || 'unknown';
        SERVICES = buildServicesList(frontendBuildVersionForDashboard);
      } catch (e) {
        console.error(
          'Drill4J: failed to fetch drill-build-info for session metadata; frontend build omitted from session:',
          e.message || e,
        );
      }
      await sendSessionMetadata(
        DRILL_API_URL,
        DRILL_API_KEY,
        DRILL_GROUP_ID,
        process.env.DRILL_SESSION_ID,
        process.env.DRILL_TEST_TASK_ID || 'playwright-tests',
        frontendIdentity,
      );
    })().catch((error) => {
      console.error('Drill4J: error sending session metadata:', error);
    });
  } else {
    console.warn('Drill4J: DRILL_API_KEY is missing, metadata export is disabled.');
  }
}

const DRILL_SESSION_ID = process.env.DRILL_SESSION_ID.trim();
const DESIRED_PATH_SEPARATOR = '/';
const DRILL_ALLOWED_TEST_RESULTS = new Set([
  'PASSED',
  'FAILED',
  'ERROR',
  'SKIPPED',
  'SMART_SKIPPED',
  'UNKNOWN',
]);

function mapStatusToDrillResult(status) {
  const normalized = String(status ?? '').toUpperCase();
  return DRILL_ALLOWED_TEST_RESULTS.has(normalized) ? normalized : 'ERROR';
}

export const test = baseTest.extend({
  forEachWorker: [
    async ({}, use) => {
      global.drill = global.drill || {};
      global.drill.sessionId = DRILL_SESSION_ID;
      await use();
    },
    { scope: 'worker', auto: true },
  ],

  forEachTest: [
    async ({ page, context }, use, testInfo) => {
      testInfo.tms = buildTmsMetadata(testInfo);
      ReportingApi.setTestCaseId(testInfo.tms.key);
      testInfo.drillTestDefinitionId = generateDefinitionId(testInfo);
      testInfo.sessionId = global.drill.sessionId;
      testInfo.drillTestLaunchId = randomUUID();
      global.drill.testLaunchId = testInfo.drillTestLaunchId;

      const client = await page.context().newCDPSession(page);
      await client.send('Network.enable');
      await client.send('Network.setExtraHTTPHeaders', {
        headers: {
          'drill-test-id': testInfo.drillTestLaunchId,
          'drill-session-id': testInfo.sessionId,
        },
      });

      const jsCoverage = createJsCoverageCollector({
        // Unconverted V8 coverage goes to Admin (-> Kafka -> js-converter), not to js-agent HTTP.
        // Build identity is fetched from <baseURL>/drill-build-info-<groupId>-<appId>.json.
        adminApiUrl: DRILL_API_URL,
        apiKey: DRILL_API_KEY,
        groupId: DRILL_GROUP_ID,
        appId: DRILL_APP_ID_FRONTEND,
        baseURL: E2E_BASE_URL,
      });
      await jsCoverage.start(context);
      // Ensure the primary page is armed even if it existed before the listener
      await jsCoverage.armPage(page);

      try {
        await use();
      } finally {
        await jsCoverage.stopAndUpload({
          sessionId: testInfo.sessionId,
          testId: testInfo.drillTestLaunchId,
        });
        jsCoverage.dispose(context);

        if (DRILL_API_KEY) {
          await sendTestMetadata(
            DRILL_API_URL,
            DRILL_API_KEY,
            DRILL_GROUP_ID,
            global.drill.sessionId,
            testInfo
          );
        }
      }
    },
    { auto: true },
  ],
});

export const expect = test.expect;

baseRequest.newContext = async (options = {}) => {
  const extraHTTPHeaders = {
    ...options.extraHTTPHeaders,
  };

  if (global.drill?.sessionId) {
    extraHTTPHeaders['drill-session-id'] = global.drill.sessionId;
  }
  if (global.drill?.testLaunchId) {
    extraHTTPHeaders['drill-test-id'] = global.drill.testLaunchId;
  }

  return originalNewContext({
    ...options,
    extraHTTPHeaders,
  });
};

export { baseRequest as request };

async function sendSessionMetadata(
  apiAddress,
  apiKey,
  groupId,
  sessionId,
  testTaskId,
  frontendIdentity,
) {
  const builds = [
    { appId: 'auth', buildVersion: DRILL_BUILD_VERSION_AUTH },
    { appId: 'backend', buildVersion: DRILL_BUILD_VERSION_BACKEND },
  ];
  if (frontendIdentity?.buildVersion || frontendIdentity?.commitSha) {
    builds.push({
      appId: frontendIdentity.appId || DRILL_APP_ID_FRONTEND,
      buildVersion: frontendIdentity.buildVersion || undefined,
      commitSha: frontendIdentity.commitSha || undefined,
    });
  }

  const payload = {
    id: sessionId,
    groupId,
    testTaskId,
    startedAt: new Date().toISOString(),
    builds,
  };

  await sendHttpRequest('put', `${apiAddress}/data-ingest/sessions`, payload, {
    'X-Api-Key': apiKey,
  });
}

async function sendTestMetadata(apiAddress, apiKey, groupId, sessionId, testInfo) {
  const metadata = {
    titlePath: testInfo.titlePath.map((x) => normalizePath(x)),
    file: path.relative(__dirname, testInfo.file),
    name: normalizePath(testInfo.title),
    reportPortalTms: testInfo.tms,
    tmsCases: testInfo.tms?.cases,
  };

  const payload = {
    groupId,
    sessionId,
    tests: [
      {
        testLaunchId: testInfo.drillTestLaunchId,
        testDefinitionId: testInfo.drillTestDefinitionId,
        result: mapStatusToDrillResult(testInfo.status),
        duration: testInfo.duration,
        details: {
          runner: 'Playwright',
          path: metadata.file,
          testName: testInfo.title,
          tags: getTags(testInfo),
          metadata,
        },
      },
    ],
  };

  await sendHttpRequest(
    'post',
    `${apiAddress}/data-ingest/tests-metadata`,
    payload,
    { 'X-Api-Key': apiKey }
  );
}

// The Drill4J test definition id is the NATURAL trace id: the primary test case key (e.g. TC-CHK-05). Drill4J aggregates metrics per
// definition (not per metadata field or tag), so this makes per-case metrics and impact analysis return case keys directly.
// Risk (accepted for now): a natural, human-chosen id instead of a generated one; keys must stay unique and stable.
function generateDefinitionId(testInfo) {
  if (testInfo.tms?.key) return testInfo.tms.key;
  const relativeFile = path.relative(__dirname, testInfo.file);
  const input = [...testInfo.titlePath, relativeFile]
    .map((x) => normalizePath(x))
    .join(DESIRED_PATH_SEPARATOR);

  return createHash('md5').update(input).digest('hex');
}

// Tags are filterable but NOT aggregated by Drill4J: they carry the requirement ids and the secondary case keys of the test.
function getTags(testInfo) {
  const own = testInfo.tags && testInfo.tags.length > 0 ? [...testInfo.tags] : [];
  const cases = testInfo.tms?.cases || [];
  const reqs = cases.flatMap((c) => c.reqs || []);
  const secondary = cases.slice(1).map((c) => c.key);
  return [...new Set([...own, ...reqs, ...secondary])];
}

function normalizePath(filePath) {
  return filePath.split(path.sep).join(DESIRED_PATH_SEPARATOR);
}

async function sendHttpRequest(method = 'post', url, body, additionalHeaders = {}) {
  const apiRequest = await originalNewContext({
    extraHTTPHeaders: additionalHeaders,
  });

  try {
    const response = await apiRequest[method](url, { data: body });
    if (!response.ok()) {
      throw new Error(`Request failed with status ${response.status()}`);
    }
  } catch (error) {
    console.error('Drill4J request error:', error.message);
  } finally {
    await apiRequest.dispose();
  }
}

function hasDrillQueryValue(value) {
  return value !== undefined && value !== null && String(value).trim() !== '';
}

const DRILL_DASHBOARD_QUERY_KEYS = [
  ['build', 'build'],
  ['path', 'path'],
  ['testResults', 'test_results'],
  ['testSession', 'test_session'],
  ['testDefinition', 'test_definition'],
  ['class', 'class'],
  ['package', 'package'],
];

export function formatDrillDashboardUrl(baseUrl, dashboardId, params = {}) {
  const origin = String(baseUrl).replace(/\/+$/, '');
  const id = String(dashboardId);
  const sp = new URLSearchParams();

  for (const [paramsKey, queryKey] of DRILL_DASHBOARD_QUERY_KEYS) {
    const value = params[paramsKey];
    if (hasDrillQueryValue(value)) {
      sp.set(queryKey, String(value).trim());
    }
  }

  const qs = sp.toString();
  return qs ? `${origin}/dashboard/${id}?${qs}` : `${origin}/dashboard/${id}`;
}

export function formatDrillSessionDashboardDescription() {
  return SERVICES.map((build) =>
    `[${build} coverage](${formatDrillDashboardUrl(DRILL_DASHBOARD_BASE_URL, '9', {
      build,
      testSession: process.env.DRILL_SESSION_ID,
    })})`
  ).join('\n');
}

export default {};
