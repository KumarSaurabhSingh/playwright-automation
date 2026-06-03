const { expect } = require('@playwright/test');

class AssertionHelper {

    static async verifyText(locator, expectedText) {

        await expect(locator)
            .toHaveText(expectedText);
    }

    static async verifyVisible(locator) {

        await expect(locator)
            .toBeVisible();
    }

    static async verifyUrl(page, expectedUrl) {

        await expect(page)
            .toHaveURL(expectedUrl);
    }
}

module.exports = AssertionHelper;