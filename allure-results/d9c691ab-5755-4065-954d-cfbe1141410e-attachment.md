# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: auth/validLogin.spec.js >> verify valid login
- Location: tests/auth/validLogin.spec.js:8:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('[data-test="username"]')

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
  13 |     async fill(locator, value){
> 14 |         await this.page.locator(locator).fill(value);
     |                                          ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  15 |     }
  16 | 
  17 |     async getText(locator){
  18 |         await this.page.locator(locator).fill(value);
  19 |     }
  20 | 
  21 |     async waitForVisible(locator){
  22 |         await this.page.locator(locator).waitFor({
  23 |             state: 'visible'
  24 |         });
  25 |     }
  26 | 
  27 |     async takeScreenshot(name){
  28 |         await this.page.screenshot({
  29 |             path: 'screenshot/${name}.png',
  30 |             fullPage: true
  31 |         });
  32 |     }
  33 | }
  34 | 
  35 | module.exports = BasePage;
  36 | 
```