const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
    const browser = await puppeteer.launch({ args: ['--no-sandbox'] });
    const page = await browser.newPage();

    // Listen for all iframe attached and loaded events
    page.on('frameattached', frame => console.log('Frame attached:', frame.url()));
    page.on('framenavigated', frame => console.log('Frame navigated:', frame.url()));

    const url = 'file:///' + path.join(__dirname, 'index.html').replace(/\\/g, '/');
    await page.goto(url, { waitUntil: 'load' });

    await page.click('.visual-container');
    await new Promise(r => setTimeout(r, 1000));

    // Evaluate if the iframe has a valid document and isn't blocked by cross origin
    const iframeDetails = await page.evaluate(() => {
        const iframe = document.getElementById('modal-iframe');
        try {
            return {
                src: iframe.src,
                contentWindowExists: !!iframe.contentWindow,
                bodyHtmlLength: iframe.contentWindow.document.body ? iframe.contentWindow.document.body.innerHTML.length : 0
            };
        } catch (e) {
            return { error: e.message, src: iframe.src };
        }
    });

    console.log(JSON.stringify(iframeDetails, null, 2));
    await browser.close();
})();
