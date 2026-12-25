import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const e2eDir = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(e2eDir, '.env') });
dotenv.config({ path: path.resolve(e2eDir, '../../docker/ecommerce/.env') });

// ReportPortal reporter is opt-in: enabled only when RP_API_KEY is set (see .env.example).
const rpEnabled = Boolean(process.env.RP_API_KEY?.trim());
const rpConfig = {
  apiKey: process.env.RP_API_KEY,
  endpoint: process.env.RP_ENDPOINT ?? 'http://localhost:8585/api/v2',
  project: process.env.RP_PROJECT ?? 'default_personal',
  launch: process.env.RP_LAUNCH ?? 'ecommerce-e2e',
  description: 'Ecommerce demo Playwright e2e (Drill4J coverage enabled)',
  attributes: [
    { key: 'groupId', value: process.env.DRILL_GROUP_ID ?? 'ecommerce' },
    { key: 'frontendBuild', value: process.env.DRILL_BUILD_VERSION_FRONTEND ?? '0.2.0' },
    { key: 'backendBuild', value: process.env.DRILL_BUILD_VERSION_BACKEND ?? process.env.DRILL_BUILD_VERSION ?? '0.1.0' },
    { key: 'authBuild', value: process.env.DRILL_BUILD_VERSION_AUTH ?? process.env.DRILL_BUILD_VERSION ?? '0.1.0' },
    { key: 'env', value: process.env.DRILL_ENV_ID ?? 'local' },
  ],
  includeTestSteps: false,
  launchUuidPrint: true,
};

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  retries: process.env.CI ? 2 : 0,
  workers: 2,
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ...(rpEnabled ? ([['@reportportal/agent-js-playwright', rpConfig]] as const) : []),
  ],
  globalSetup: './playwright.global-setup',
  globalTeardown: './playwright.global-teardown',
  timeout: 60_000,
  use: {
    baseURL: process.env.E2E_BASE_URL ?? 'http://localhost',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'default',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
