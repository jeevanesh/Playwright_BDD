const { chromium, firefox, webkit } = require('playwright');
function
    getBrowserInstance(name) {
    switch (name) {
        case 'firefox':
            return firefox;
        case 'webkit':
            return webkit;
        case 'chromium':
        default:
            return chromium;
    }
}

async function launchBrowser(browserName = 'chromium', headless = false) {
    const browserType = getBrowserInstance(browserName);
    const browser = await browserType.launch({
        headless,
    });

    // Simulate a maximized window by using a large viewport size 
    const context = await browser.newContext({
        viewport: { width: 1536, height: 864 },
    });

    const page = await context.newPage();
    return { browser, context, page };
}

module.exports = {
    launchBrowser
};
