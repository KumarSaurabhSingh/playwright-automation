const BasePage =
    require('../pages/BasePage');

const {
    headerLocators
} = require('../locators/headerLocators');

class HeaderComponent extends BasePage {

    constructor(page) {

        super(page);
    }

    async clickCart() {

        await this.click(
            headerLocators.shoppingCart
        );
    }

    async openMenu() {

        await this.click(
            headerLocators.hamburgerMenu
        );
    }

    async getLogoText() {

        return await this.getText(
            headerLocators.appLogo
        );
    }
}

module.exports =
    HeaderComponent;