/**
 * CDP precise JS coverage + Debugger.scriptParsed hashes for Drill js-agent.
 * Arms every new page/target in the browser context.
 */

export function createJsCoverageCollector({
  jsAgentUrl,
  groupId,
  appId,
  buildVersion,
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

    if (!coverageResults.length || !jsAgentUrl) {
      return { coverageCount: 0 };
    }

    const nested = {
      coverage: JSON.stringify({
        timestamp: Date.now(),
        result: coverageResults,
      }),
      scripts: JSON.stringify(allScripts),
      testId,
      sessionId,
    };

    const url = `${jsAgentUrl.replace(/\/$/, '')}/groups/${groupId}/agents/${appId}/builds/${buildVersion}/v8-coverage`;
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId,
          data: JSON.stringify(nested),
        }),
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const body = await response.json().catch(() => ({}));
      // Prefer js-agent mapped method count; fall back to raw V8 script entries
      return {
        coverageCount: typeof body.coverageCount === 'number' ? body.coverageCount : coverageResults.length,
        rawScriptCount: coverageResults.length,
      };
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
