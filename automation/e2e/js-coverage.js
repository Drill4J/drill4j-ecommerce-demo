/**
 * CDP precise JS coverage + Debugger.scriptParsed hashes, posted unconverted to Drill Admin
 * (POST /api/data-ingest/unconverted-coverage). Admin forwards it to Kafka (js-unconverted-coverage)
 * where js-converter maps it to method coverage.
 * Arms every new page/target in the browser context.
 *
 * Build identity is resolved from the public FE sidecar:
 *   <baseURL>/drill-build-info-<groupId>-<appId>.json
 * (same host + path prefix as the SPA under test).
 */

/** Synthetic instance id: one per JS build; must match what js-parser registered. */
export function jsInstanceId(groupId, appId, buildVersion) {
  return `js-${groupId}-${appId}-${buildVersion}`;
}

/** Resolve sidecar URL relative to the Playwright/app base path (not origin root alone). */
export function drillBuildInfoUrl(baseURL, groupId, appId) {
  const base = String(baseURL || '').endsWith('/') ? String(baseURL) : `${baseURL}/`;
  return new URL(`drill-build-info-${groupId}-${appId}.json`, base).toString();
}

/**
 * Fetch and validate drill-build-info from the app under test.
 * @throws on network/HTTP/schema failure (caller decides whether to abort coverage upload).
 */
export async function fetchDrillBuildInfo(baseURL, groupId, appId) {
  const url = drillBuildInfoUrl(baseURL, groupId, appId);
  const response = await fetch(url, { cache: 'no-store' });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} fetching ${url}`);
  }
  const json = await response.json();
  if (!json?.groupId || !json?.appId) {
    throw new Error(`invalid drill-build-info at ${url}: missing groupId/appId`);
  }
  if (!json.buildVersion && !json.commitSha) {
    throw new Error(`invalid drill-build-info at ${url}: need buildVersion or commitSha`);
  }
  const buildVersion = json.buildVersion != null ? String(json.buildVersion) : null;
  return {
    groupId: String(json.groupId),
    appId: String(json.appId),
    buildVersion,
    commitSha: json.commitSha != null ? String(json.commitSha) : null,
    instanceId:
      json.instanceId ||
      (buildVersion ? jsInstanceId(json.groupId, json.appId, buildVersion) : undefined),
  };
}

export function createJsCoverageCollector({
  adminApiUrl,
  apiKey,
  /** Used to locate drill-build-info-<groupId>-<appId>.json */
  groupId,
  appId,
  /** Playwright baseURL / SPA base path (e.g. http://localhost or http://localhost/shop/) */
  baseURL,
}) {
  const sessions = new Map();
  const scriptsByUrl = new Map();
  let contextHandler = null;
  let browserCdp = null;

  async function armPage(page) {
    if (sessions.has(page)) return;
    const client = await page.context().newCDPSession(page);
    const scripts = [];

    client.on('Debugger.scriptParsed', (event) => {
      if (!event?.url || !event?.hash) return;
      scripts.push({ url: event.url, hash: event.hash });
      scriptsByUrl.set(event.url, event.hash);
    });

    await client.send('Debugger.enable');
    await client.send('Profiler.enable');
    await client.send('Profiler.startPreciseCoverage', {
      callCount: true,
      detailed: true,
    });

    sessions.set(page, { client, scripts });
  }

  async function start(context) {
    contextHandler = async (page) => {
      try {
        await armPage(page);
      } catch (e) {
        console.error('Drill4J JS coverage: failed to arm page', e.message);
      }
    };
    context.on('page', contextHandler);

    for (const page of context.pages()) {
      await armPage(page);
    }

    // Best-effort: also listen via browser-level Target auto-attach when available
    try {
      browserCdp = await context.newCDPSession(context.pages()[0] || (await context.newPage()));
      // Prefer page-level sessions; Target auto-attach across Playwright can conflict.
    } catch {
      // ignore
    }
  }

  async function stopAndUpload({ sessionId, testId }) {
    const coverageResults = [];
    const allScripts = [];

    for (const [, { client, scripts }] of sessions) {
      try {
        const taken = await client.send('Profiler.takePreciseCoverage');
        coverageResults.push(...(taken?.result || []));
        allScripts.push(...scripts);
        await client.send('Profiler.stopPreciseCoverage').catch(() => {});
      } catch (e) {
        console.error('Drill4J JS coverage: takePreciseCoverage failed', e.message);
      }
    }

    // Include any scripts recorded globally
    for (const [url, hash] of scriptsByUrl) {
      if (!allScripts.some((s) => s.url === url)) {
        allScripts.push({ url, hash });
      }
    }

    sessions.clear();

    if (!coverageResults.length || !adminApiUrl) {
      return { coverageCount: 0 };
    }

    let identity;
    try {
      identity = await fetchDrillBuildInfo(baseURL, groupId, appId);
    } catch (e) {
      // Hard-fail coverage send only — do not throw (tests must continue).
      console.error(
        'Drill4J JS coverage: failed to resolve build identity from drill-build-info; skipping coverage upload:',
        e.message || e,
      );
      return { coverageCount: 0, error: e.message || String(e) };
    }

    // Admin DTO: UnconvertedCoveragePayload
    const payload = {
      groupId: identity.groupId,
      appId: identity.appId,
      instanceId: identity.instanceId,
      buildVersion: identity.buildVersion,
      commitSha: identity.commitSha,
      sessionId,
      testId,
      coverage: {
        timestamp: Date.now(),
        result: coverageResults,
      },
      scripts: allScripts,
    };

    const url = `${adminApiUrl.replace(/\/$/, '')}/data-ingest/unconverted-coverage`;
    try {
      const response = await fetch(url, {
        method: 'POST',
        // Admin requires exactly application/json (no charset)
        headers: {
          'Content-Type': 'application/json',
          ...(apiKey ? { 'X-Api-Key': apiKey } : {}),
        },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      // Conversion to method coverage is asynchronous (Kafka -> js-converter); report raw V8 script entries.
      return { coverageCount: coverageResults.length, rawScriptCount: coverageResults.length, identity };
    } catch (e) {
      console.error('Drill4J JS coverage: upload failed', e.message);
      return { coverageCount: 0, error: e.message };
    }
  }

  function dispose(context) {
    if (contextHandler) {
      context.off('page', contextHandler);
      contextHandler = null;
    }
    sessions.clear();
    scriptsByUrl.clear();
    browserCdp = null;
  }

  return { start, stopAndUpload, dispose, armPage };
}
