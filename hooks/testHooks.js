const {
    test
} = require('../fixtures/baseFixture');

test.beforeEach(async () => {

    console.log('Starting Test');
});

test.afterEach(async ({ page }, testInfo) => {

    if (
        testInfo.status !==
        testInfo.expectedStatus
    ) {

        await page.screenshot({

            path:
            `screenshots/failure-${Date.now()}.png`,

            fullPage: true
        });
    }

    console.log('Test Finished');
});