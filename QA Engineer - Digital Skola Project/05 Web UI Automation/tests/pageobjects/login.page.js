const { By } = require('selenium-webdriver');

class LoginPage {
    constructor(driver) {
        this.driver = driver;
        this.url = 'https://www.saucedemo.com/';
        
        // Selectors
        this.usernameField = By.id('user-name');
        this.passwordField = By.id('password');
        this.loginBtn = By.id('login-button');
        // Gunakan CSS Selector untuk error message
        this.errorMessage = By.css('h3[data-test="error"]');
    }

    async open() {
        await this.driver.get(this.url);
    }
}

module.exports = LoginPage;