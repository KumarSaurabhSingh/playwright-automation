const BasePage =
    require('../pages/BasePage');

const {
    sideMenuLocators
} = require('../locators/sideMenuLocators');

class SideMenuComponent extends BasePage {

    constructor(page) {

        super(page);
    }

    async logout() {

        await this.click(
            sideMenuLocators.logout
        );
    }

    async clickAbout() {

        await this.click(
            sideMenuLocators.about
        );
    }

    async resetAppState() {

        await this.click(
            sideMenuLocators.resetAppState
        );
    }
}

module.exports =
    SideMenuComponent;