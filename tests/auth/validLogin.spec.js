const {
    test,
    expect
} = require('../../fixtures/baseFixture');

require('../../hooks/testHooks');
const environment = require('../../utils/environment');

test(
    'verify valid login',
    async ({ page, loginPage }) => {

        await loginPage.openApplication();

        await loginPage.login(
            environment.username,
            environment.password
        )

        await expect(page)
            .toHaveURL(/inventory/);

        await loginPage.takeScreenshot(
            'valid-login-success'
        );
    }
);