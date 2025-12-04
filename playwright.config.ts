import { defineConfig, devices } from '@playwright/test';
import { defineBddConfig, cucumberReporter } from 'playwright-bdd';

const testDir = defineBddConfig({
  features: 'src/tests/features/**/*.feature',
  steps: 'src/tests/steps/**/*.ts',
  importTestFrom: 'src/fixtures/fixtures.ts',
  disableWarnings: { importTestFrom: true },
});

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
import 'dotenv/config';

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir,
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 1 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 4 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  timeout: 2400000, // Tiempo máximo de ejecución de un test
  reporter: [
    cucumberReporter('json', {
      outputFile: 'reports/cucumber/json/report.json',
      addProjectToFeatureName: true,
      addMetadata: 'list',
    }),
    [process.env.CI ? 'list' : 'list'],
  ],
  use: {
    /* Base URL to use in actions like `await page.goto('/')`. */
    baseURL: 'https://www.demoblaze.com/',
    screenshot: 'on',
    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
    /* Open the browser in Spanish */
    locale: 'es-ES',
    /* Set the timeout of each action in 30 seconds*/
    actionTimeout: 30000, 
  },
  /* Configure projects for major browsers */
  expect: {
    timeout: 30000, // Timeout para todos los `expect()`
  },
  projects: [
     {
       name: 'chromium',
       use: { ...devices['Desktop Chrome'] },
     },

//    {
//      name: 'firefox',
//      use: { ...devices['Desktop Firefox'] },
//    },

//    {
//      name: 'webkit',
//      use: { ...devices['Desktop Safari'] },
//    },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // }, 
  ],
});
