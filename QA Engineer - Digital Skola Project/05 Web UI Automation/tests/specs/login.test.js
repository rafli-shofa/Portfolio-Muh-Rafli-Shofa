const { Builder, until } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');
const { expect } = require('chai');
const fs = require('fs');
const LoginPage = require('../pageobjects/login.page');
const loginAction = require('../actions/login.action');
const { compareVisual } = require('../../utilities/visual_regression.helper');

describe('Web UI Automation Advance - SauceDemo', function () {
    this.timeout(60000);
    let driver;
    let loginPage;

    // Pastikan folder folder screenshot tersedia sebelum test jalan
    const dirs = ['./screenshots/actual', './screenshots/baseline', './screenshots/diff'];
    dirs.forEach(dir => {
        if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    });

    before(async () => {
        let options = new chrome.Options();
        
        // Konfigurasi Chrome: Incognito & Disable Automation Flag
        options.addArguments('--incognito');
        options.addArguments('--disable-notifications');
        options.addArguments('--no-sandbox');
        options.addArguments('--disable-dev-shm-usage');
        options.excludeSwitches(['enable-automation']);

        driver = await new Builder()
            .forBrowser('chrome')
            .setChromeOptions(options)
            .build();
            
        loginPage = new LoginPage(driver);
    });

    after(async () => {
        if (driver) await driver.quit();
    });

    beforeEach(async () => {
        await loginPage.open();
        // Bersihkan session & cache agar test tetap 'clean'
        await driver.executeScript('window.localStorage.clear();');
        await driver.executeScript('window.sessionStorage.clear();');
        await driver.manage().deleteAllCookies();
        await driver.navigate().refresh();
    });

    /**
     * Helper untuk mengambil screenshot dan membandingkan secara visual
     */
    async function takeAndCompare(filename) {
        const ss = await driver.takeScreenshot();
        const actualPath = `./screenshots/actual/${filename}.png`;
        fs.writeFileSync(actualPath, ss, 'base64');
        
        // Melakukan Visual Regression Check
        const diffPixels = await compareVisual(filename);
        return diffPixels;
    }

    it('Positive Case: Login Success', async () => {
        await loginAction(driver, loginPage, 'standard_user', 'secret_sauce');
        
        // Tunggu loading dashboard
        await driver.wait(until.urlContains('/inventory.html'), 10000);
        
        // Assert Visual & Functional
        const diff = await takeAndCompare('login-positive');
        expect(await driver.getCurrentUrl()).to.include('/inventory.html');
        // Toleransi perbedaan visual (misal max 50 pixel)
        expect(diff).to.be.below(50, 'Visual dashboard berubah!');
    });

    it('Negative Case: Invalid Username', async () => {
        await loginAction(driver, loginPage, 'user_salah_banget', 'secret_sauce');
        
        const errorEl = await driver.wait(until.elementLocated(loginPage.errorMessage), 10000);
        await takeAndCompare('login-invalid');
        
        const text = await errorEl.getText();
        expect(text).to.include('Username and password do not match');
    });

    it('Negative Case: Wrong Password', async () => {
        await loginAction(driver, loginPage, 'standard_user', 'password_ngasal');
        
        const errorEl = await driver.wait(until.elementLocated(loginPage.errorMessage), 10000);
        await takeAndCompare('login-wrong-password');
        
        const text = await errorEl.getText();
        expect(text).to.include('Username and password do not match');
    });

    it('Negative Case: Locked Out User', async () => {
        await loginAction(driver, loginPage, 'locked_out_user', 'secret_sauce');
        
        const errorEl = await driver.wait(until.elementLocated(loginPage.errorMessage), 10000);
        await takeAndCompare('login-locked');
        
        const text = await errorEl.getText();
        expect(text).to.include('Sorry, this user has been locked out');
    });
});