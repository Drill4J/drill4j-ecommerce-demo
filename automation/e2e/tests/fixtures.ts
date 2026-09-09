import * as playwright from '@playwright/test';
import { pathToFileURL } from 'node:url';

// Specs take `test` from here. E2E_FIXTURES may point to a module whose default export
// receives this Playwright instance and returns an extended `test`.
const extension = process.env.E2E_FIXTURES;

export const test: typeof playwright.test = extension
  ? (await import(pathToFileURL(extension).href)).default(playwright)
  : playwright.test;
