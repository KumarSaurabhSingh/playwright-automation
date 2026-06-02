const {
    test,
    expect
} = require('../../fixtures/baseFixture');

require('../../hooks/testHooks');

test(
    'verify valid login',
    async ({ page, loginPage }) => {

        await loginPage.openApplication();

        await loginPage.login(
            'standard_user',
            'secret_sauce'
        );

        await expect(page)
            .toHaveURL(/inventory/);

        await loginPage.takeScreenshot(
            'valid-login-success'
        );
    }
);