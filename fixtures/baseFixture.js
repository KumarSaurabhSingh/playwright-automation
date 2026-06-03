const base = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');

const HeaderComponent =
require('../components/HeaderComponent');

const SideMenuComponent =
require('../components/SideMenuComponent');

const FooterComponent =
require('../components/FooterComponent');

exports.test = base.test.extend({

    loginPage: async ({ page }, use) => {

        const loginPage =
            new LoginPage(page);

        await use(loginPage);
    }
});

exports.expect = base.expect;