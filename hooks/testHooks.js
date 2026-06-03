const { test } = require('../fixtures/baseFixture');
const logger = require('../utils/logger');

test.beforeEach(async ({ page }, testInfo) => {

    logger.info(
        `STARTING TEST: ${testInfo.title}`
    );

    testInfo.startTime = Date.now();
});

test.afterEach(async ({ page }, testInfo) => {

    const executionTime =
        Date.now() -
        testInfo.startTime;

    if (
        testInfo.status !==
        testInfo.expectedStatus
    ) {

        logger.error(
            `FAILED TEST: ${testInfo.title}`
        );

        try {

            const screenshot = await page.screenshot({
                fullPage: true
            });

            await testInfo.attach(
                'Failure Screenshot',
                {
                    body: screenshot,
                    contentType: 'image/png'
                }
            );

        } catch (error) {

            logger.error(
                `Screenshot capture failed: ${error.message}`
            );
        }
    }

    logger.info(
        `FINISHED TEST: ${testInfo.title}`
    );

    logger.info(
        `STATUS: ${testInfo.status}`
    );

    logger.info(
        `EXECUTION TIME: ${executionTime} ms`
    );
});