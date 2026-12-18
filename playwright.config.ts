import { defineConfig, devices } from '@playwright/test';
import dotenv from "dotenv"
import path from 'node:path';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */

dotenv.config({

  // path:"./env-files/.env.encryptedValues",

  // path:path.resolve('env-files','.env.encryptedValues'),

  // path: "./env-files/.env.qa"
  // path:`./env-files/.env.${process.env.TEST_ENV}`

  path: process.env.TEST_ENV ? `./env-files/.env.${process.env.TEST_ENV}`: './env-files/.env.qa'


})



export default defineConfig({

  // globalSetup:"./global-setup.ts",

  // grep:/UI/,
  grepInvert:/sanity/,

  testDir: './tests',
  
  /* Run tests in files in parallel */
  fullyParallel: false,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 1,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  // reporter: [['allure-playwright',{resultsDir:'HRMResults'}]],
  reporter:[['html',{open:'on-failure'}]],
  // reporter:[['json',{outputFile:'report.json'}]],
  // reporter:[['junit',{outputFile:'reportJunit2.xml'}]],
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    // baseURL: 'http://localhost:3000',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
    headless:false,
    
    // storageState:"/playwright/.auth/auth.json"
  },

  /* Configure projects for major browsers */
  projects: [
    // {
    //   name:'setup',
    //   testMatch:"global.Setup.ts"
    // },

    {
      //name: 'chromium',
      //dependencies:['setup'],
      use: { ...devices['Desktop Chrome'],
      // storageState:"./Playwright/.auth/auth.json"
       },
       
    },

    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },

    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },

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

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
