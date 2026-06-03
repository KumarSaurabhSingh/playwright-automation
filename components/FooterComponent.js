const BasePage =
    require('../pages/BasePage');

const {
    footerLocators
} = require('../locators/footerLocators');

class FooterComponent extends BasePage {

    constructor(page) {

        super(page);
    }

    async getFooterText() {

        return await this.getText(
            footerLocators.footerText
        );
    }
}

module.exports =
    FooterComponent;