# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: auth/validLogin.spec.js >> verify valid login
- Location: tests/auth/validLogin.spec.js:8:1

# Error details

```
Error: locator.fill: Target page, context or browser has been closed
Call log:
  - waiting for locator('[data-test="username"]')

```

```
Error: page.screenshot: Target page, context or browser has been closed
```

# Test source

```ts
  1  | const {
  2  |     test
  3  | } = require('../fixtures/baseFixture');
  4  | 
  5  | test.beforeEach(async ({ page }) => {
  6  |     console.log('Starting Test');
  7  | });
  8  | 
  9  | test.afterEach(async ({ page }, testInfo) => {
  10 |     if (testInfo.status !== testInfo.expectedStatus) {
> 11 |         await page.screenshot({
     |                    ^ Error: page.screenshot: Target page, context or browser has been closed
  12 |             path: `screenshots/failure-${Date.now()}.png`,
  13 |             fullPage: true
  14 |         });
  15 |     }
  16 | 
  17 |     console.log('Test Finished');
  18 | });
```