const { Given, When, Then } = require('@cucumber/cucumber');
const { launchBrowser } = require('../Support/browserManager');

let browser, context, page;

Given('I am on the login page', async function () {
    const browserName = 'chromium'; // Change this to 'chromium' or 'firefox' if needed
    ({ browser, context, page } = await launchBrowser(browserName, false));

    await page.goto('http://secure.smartbearsoftware.com/samples/TestComplete11/WebOrders/Login.aspx');
});

When('I login with username {string} and password {string}', async function (username, password) {
    await page.fill('#ctl00_MainContent_username', username);
    await page.fill('#ctl00_MainContent_password', password);
    await page.click('#ctl00_MainContent_login_button');
});


Then('I should see a {string} link', async function (linkText) {
    const link = await page.locator(`a:has-text("${linkText}")`);
    if (!(await link.isVisible())) {
        throw new Error(`Expected to see a link with text "${linkText}")`);
    }
    await browser.close();
});