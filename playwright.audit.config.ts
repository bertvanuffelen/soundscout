/**
 * Mobiele audit — alleen navigeren, fotograferen en meten (geen beweringen).
 * Eigen poort, zodat het niet botst met `npm run dev` (5173) of `npm run e2e` (5180).
 *
 *   CI=1 AUDIT_PORT=5197 npx playwright test -c playwright.audit.config.ts --workers=2
 *
 * Resultaat: docs/mobiel-audit/shots/<formaat>/*.jpg + docs/mobiel-audit/data/*.json
 * Reviewpagina bouwen: node docs/mobiel-audit/build-review.mjs
 */
import { defineConfig, devices } from '@playwright/test';

const PORT = Number(process.env.AUDIT_PORT ?? 5197);
const GROOT = process.env.AUDIT_VP === 'groot'; // desktop/tablet: geen telefoon-emulatie

export default defineConfig({
  testDir: './docs/mobiel-audit/specs',
  testMatch: /.*\.audit\.ts$/,
  outputDir: './docs/mobiel-audit/.results',
  timeout: 240_000,
  fullyParallel: true,
  retries: 0,
  reporter: [['list']],
  use: {
    ...devices['Desktop Chrome'],
    baseURL: `http://localhost:${PORT}`,
    locale: 'nl-NL',
    timezoneId: 'Europe/Amsterdam',
    deviceScaleFactor: 2,
    isMobile: !GROOT,
    hasTouch: !GROOT,
    userAgent: GROOT ? undefined :
      'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36',
    launchOptions: { args: ['--autoplay-policy=no-user-gesture-required'] },
  },
  webServer: {
    command: `npx vite --port ${PORT} --strictPort`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: true,
    timeout: 90_000,
    env: {
      VITE_SUPABASE_URL: `http://localhost:${PORT}/__e2e-supabase`,
      VITE_SUPABASE_ANON_KEY: 'e2e-anon-key',
    },
  },
});
