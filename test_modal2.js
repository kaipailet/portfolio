const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
    const browser = await puppeteer.launch({ args: ['--no-sandbox'] });
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 720 });

    const url = 'file:///' + path.join(__dirname, 'index.html').replace(/\\/g, '/');
    await page.goto(url, { waitUntil: 'load' });

    // hover to trigger iframe load
    await page.hover('.visual-container');
    await new Promise(r => setTimeout(r, 1000));

    await page.click('.visual-container');
    await new Promise(r => setTimeout(r, 1000));

    await page.screenshot({ path: path.join(__dirname, 'modal_debug.png') });
    console.log('Saved modal_debug.png');

    await browser.close();
})();
