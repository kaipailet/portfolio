const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
    const browser = await puppeteer.launch({ args: ['--no-sandbox'] });
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 720 });

    const url = 'file:///' + path.join(__dirname, 'index.html').replace(/\\/g, '/');
    await page.goto(url, { waitUntil: 'load' });

    await page.click('.visual-container');
    await new Promise(r => setTimeout(r, 1000));

    const dimensions = await page.evaluate(() => {
        const modal = document.getElementById('project-modal');
        const content = document.querySelector('.modal-content');
        const body = document.querySelector('.modal-body');
        const preview = document.querySelector('.modal-preview');
        const iframe = document.getElementById('modal-iframe');
        return {
            modalDisplay: getComputedStyle(modal).display,
            modalDimensions: { w: modal.offsetWidth, h: modal.offsetHeight },
            contentDimensions: { w: content.offsetWidth, h: content.offsetHeight },
            bodyDimensions: { w: body.offsetWidth, h: body.offsetHeight },
            previewDimensions: { w: preview.offsetWidth, h: preview.offsetHeight },
            iframeDimensions: { w: iframe.offsetWidth, h: iframe.offsetHeight },
        };
    });

    console.log(JSON.stringify(dimensions, null, 2));

    await browser.close();
})();
