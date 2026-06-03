const logger = require('../utils/logger');

class BasePage {

    constructor(page) {

        this.page = page;
    }

    async navigate(url) {

        await this.page.goto(url, {
            waitUntil: 'domcontentloaded'
        });
    }

    // async click(locator) {

    //     await this.page.locator(locator)
    //         .waitFor({
    //             state: 'visible'
    //         });

    //     await this.page.locator(locator)
    //         .click();
    // }

    async click(locator){

    logger.info(
        `Clicking ${locator}`
    );

    await this.page.locator(locator)
        .click();
}

    async fill(locator, value) {

        await this.page.locator(locator)
            .waitFor({
                state: 'visible'
            });

        await this.page.locator(locator)
            .fill(value);
    }

    async getText(locator) {

        await this.page.locator(locator)
            .textContent();
    }

    async isVisible(locator) {

        return await this.page
            .locator(locator)
            .isVisible();
    }

    async waitForElement(locator) {

        await this.page.locator(locator)
            .waitFor({
                state: 'visible'
            });
    }

    async takeScreenshot(fileName) {

        await this.page.screenshot({
            path: `screenshots/${fileName}.png`,
            fullPage: true
        });
    }
}

module.exports = BasePage;