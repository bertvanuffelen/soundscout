import base from './playwright.config';
const PORT = 5199;
export default {
  ...base, testDir: './e2e/naspelen', outputDir: './e2e/.results-naspelen', fullyParallel: true, workers: 4,
  use: { ...base.use, baseURL: `http://localhost:${PORT}`, viewport: { width: 1366, height: 768 }, serviceWorkers: 'block' as const },
  webServer: { command: `npx vite --port ${PORT} --strictPort`, url: `http://localhost:${PORT}`, reuseExistingServer: false, timeout: 60_000,
    env: { VITE_SUPABASE_URL: `http://localhost:${PORT}/__e2e-supabase`, VITE_SUPABASE_ANON_KEY: 'e2e-anon-key' } },
};
