#!/usr/bin/env node
// Fails (exit 1) when any Playwright test has no { type: 'tms', description: '<TC key>' } annotation, or a malformed key.
// Usage: npm run check:tms   (lists tests with `playwright test --list`, no browser needed)
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
// the JSON goes to a file: dotenv and other libraries print banners to stdout
const dir = mkdtempSync(join(tmpdir(), 'check-tms-'));
const outFile = join(dir, 'list.json');
try {
  execFileSync('npx', ['playwright', 'test', '--list', '--reporter=json', '--project=default'], { stdio: ['ignore', 'ignore', 'inherit'], shell: process.platform === 'win32', env: { ...process.env, PLAYWRIGHT_JSON_OUTPUT_NAME: outFile } });
} catch (e) { console.error('playwright --list failed'); process.exit(2); }
const report = JSON.parse(readFileSync(outFile, 'utf8'));
rmSync(dir, { recursive: true, force: true });
const KEY = /^TC-[A-Z]+-\d+$/;
const bad = []; let n = 0;
const walk = (suite) => {
  for (const spec of suite.specs || []) for (const t of spec.tests || []) {
    n++;
    const keys = (t.annotations || []).filter((a) => a.type === 'tms').map((a) => a.description);
    if (!keys.length) bad.push(`${spec.file}: "${spec.title}" has no tms annotation`);
    else for (const k of keys) if (!KEY.test(k)) bad.push(`${spec.file}: "${spec.title}" has malformed TC key "${k}"`);
  }
  (suite.suites || []).forEach(walk);
};
(report.suites || []).forEach(walk);
if (bad.length) { console.error(bad.join('\n')); console.error(`\n${bad.length} of ${n} tests violate the TMS annotation rule`); process.exit(1); }
console.log(`OK: all ${n} tests carry a TC key`);
