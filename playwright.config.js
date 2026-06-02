require('dotenv').config();

module.exports = {



  testDir: './tests',

  fullyParallel: true,

  forbidOnly: !!process.env.CI,

  retries: process.env.CI ? 2 : 1,

  workers: process.env.CI ? 1 : 2,

  timeout: 60000,

  expect: {
    timeout: 10000
  },

  reporter: [
    ['html', {
      outputFolder: 'reports/html-report',
      open: 'never'
    }],
    ['list'],
    ['allure-playwright']
  ],

  use: {

    /*
      IMPORTANT:
      Hardcoding temporarily for debugging.
      Once working, move back to process.env.BASE_URL
    */

    baseURL:
        process.env.BASE_URL,

    browserName: 'chromium',

    headless: false,

    viewport: {
      width: 1440,
      height: 900
    },

    ignoreHTTPSErrors: true,

    actionTimeout: 15000,

    navigationTimeout: 30000,

    screenshot: 'only-on-failure',

    video: 'retain-on-failure',

    trace: 'retain-on-failure'
  },

  projects: [

    {
      name: 'chromium',

      use: {
        browserName: 'chromium'
      }
    }

    /*
      COMMENTED FOR DEBUGGING

      Add Firefox later after Chromium works.

    */

    // {
    //   name: 'firefox',
    //   use: {
    //     browserName: 'firefox'
    //   }
    // }
  ]
};