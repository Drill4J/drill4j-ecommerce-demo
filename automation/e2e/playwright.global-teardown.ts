import path from 'path';
import dotenv from 'dotenv';
import { readFileSync, unlinkSync, existsSync } from 'fs';
import { fileURLToPath } from 'url';
import { request } from '@playwright/test';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '.env') });
dotenv.config({ path: path.resolve(__dirname, '../../docker/ecommerce/.env') });

const SESSION_ID_FILE = path.resolve(__dirname, '.drill-session-id');

/**
 * Session coverage lives in raw_data immediately; metrics (Drill UI) need
 * testSessionCoverage ETL via POST /api/metrics/sync.
 */
export default async function globalTeardown() {
  const apiKey = process.env.DRILL_API_KEY?.trim();
  let sessionId = process.env.DRILL_SESSION_ID?.trim();
  if (!sessionId && existsSync(SESSION_ID_FILE)) {
    sessionId = readFileSync(SESSION_ID_FILE, 'utf8').trim();
  }
  const groupId = process.env.DRILL_GROUP_ID?.trim() || 'ecommerce';
  const apiUrl = (
    process.env.DRILL_API_URL?.trim() || 'http://localhost:8090/api'
  ).replace('http://host.docker.internal:8090/api', 'http://localhost:8090/api');

  if (!apiKey || !sessionId) return;

  // Java agents flush coverage on an interval; give them a moment before ETL.
  await new Promise((r) => setTimeout(r, 5000));

  const api = await request.newContext({
    extraHTTPHeaders: { 'X-Api-Key': apiKey },
  });
  try {
    const groupSync = await api.post(
      `${apiUrl}/metrics/sync?groupId=${encodeURIComponent(groupId)}`
    );
    if (!groupSync.ok()) {
      console.warn(`Drill4J group metrics sync failed: HTTP ${groupSync.status()}`);
    }
    const sessionSync = await api.post(
      `${apiUrl}/metrics/sync?groupId=${encodeURIComponent(groupId)}&testSessionId=${encodeURIComponent(sessionId)}`
    );
    if (!sessionSync.ok()) {
      console.warn(`Drill4J session metrics sync failed: HTTP ${sessionSync.status()}`);
    } else {
      console.log(`Drill4J metrics synced for session ${sessionId}`);
    }
  } catch (e) {
    console.warn('Drill4J metrics sync error:', e?.message || e);
  } finally {
    await api.dispose();
    try {
      if (existsSync(SESSION_ID_FILE)) unlinkSync(SESSION_ID_FILE);
    } catch {
      // ignore
    }
  }
}

