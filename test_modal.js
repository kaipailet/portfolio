const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
    const browser = await puppeteer.launch({ args: ['--no-sandbox'] });
    const page = await browser.newPage();

    page.on('console', msg => console.log('PAGE LOG:', msg.text()));
    page.on('pageerror', error => console.log('PAGE ERROR:', error.message));

    const url = 'file:///' + path.join(__dirname, 'index.html').replace(/\\/g, '/');
    await page.goto(url, { waitUntil: 'load' });

    console.log('Clicking the visual container...');
    await page.waitForSelector('.visual-container');
    await page.click('.visual-container');

    await new Promise(r => setTimeout(r, 1000));

    const isModalVisible = await page.evaluate(() => {
        const modal = document.getElementById('project-modal');
        const iframe = document.getElementById('modal-iframe');
        return {
            display: modal.style.display,
            iframeSrc: iframe.src
        };
    });

    console.log('Modal State:', isModalVisible);

    await browser.close();
})();
