const { until, Key } = require('selenium-webdriver');

async function loginAction(driver, loginPage, username, password) {
    await driver.wait(until.elementLocated(loginPage.usernameField), 10000);
    
    const userEl = await driver.findElement(loginPage.usernameField);
    await userEl.click();
    await userEl.sendKeys(Key.CONTROL, 'a', Key.DELETE);
    await userEl.sendKeys(username);

    const passEl = await driver.findElement(loginPage.passwordField);
    await passEl.click();
    await passEl.sendKeys(Key.CONTROL, 'a', Key.DELETE);
    await passEl.sendKeys(password);
    
    await driver.findElement(loginPage.loginBtn).click();
}

// EXPORT LANGSUNG FUNGSINYA
module.exports = loginAction;