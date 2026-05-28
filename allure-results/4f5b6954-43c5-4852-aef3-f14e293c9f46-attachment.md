# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: auth/validLogin.spec.js >> verify valid login
- Location: tests/auth/validLogin.spec.js:8:1

# Error details

```
TimeoutError: locator.waitFor: Timeout 15000ms exceeded.
Call log:
  - waiting for locator('#user-name') to be visible

```

# Test source

```ts
  1  | class BasePage{
  2  |     constructor(page){
  3  |         this.page = page;
  4  |     }
  5  |     async navigate(url){
  6  |         await this.page.goto(url);
  7  |     }
  8  | 
  9  |     async click(locator){
  10 |         await this.page.locator(locator).click();
  11 |     }
  12 | 
  13 |     async fill(locator, value) {
  14 | 
  15 |     await this.page.locator(locator)
> 16 |         .waitFor({
     |          ^ TimeoutError: locator.waitFor: Timeout 15000ms exceeded.
  17 |             state: 'visible'
  18 |         });
  19 | 
  20 |         await this.page.locator(locator)
  21 |             .fill(value);
  22 |     }
  23 | 
  24 |     async getText(locator){
  25 |         await this.page.locator(locator).fill(value);
  26 |     }
  27 | 
  28 |     async waitForVisible(locator){
  29 |         await this.page.locator(locator).waitFor({
  30 |             state: 'visible'
  31 |         });
  32 |     }
  33 | 
  34 |     async takeScreenshot(name){
  35 |         await this.page.screenshot({
  36 |             path: 'screenshot/${name}.png',
  37 |             fullPage: true
  38 |         });
  39 |     }
  40 | }
  41 | 
  42 | module.exports = BasePage;
  43 | 
```