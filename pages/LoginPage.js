const BasePage = require('./BasePage');

class LoginPage extends BasePage {

    constructor(page) {

        super(page);

        this.usernameInput = '#user-name';

        this.passwordInput = '#password';

        this.loginButton = '#login-button';
    }

    async openApplication() {

        await this.navigate(
            'https://www.saucedemo.com'
        );
    }

    async enterUsername(username) {

        await this.fill(
            this.usernameInput,
            username
        );
    }

    async enterPassword(password) {

        await this.fill(
            this.passwordInput,
            password
        );
    }

    async clickLoginButton() {

        await this.click(
            this.loginButton
        );
    }

    async login(username, password) {

        await this.enterUsername(username);

        await this.enterPassword(password);

        await this.clickLoginButton();
    }
}

module.exports = LoginPage;