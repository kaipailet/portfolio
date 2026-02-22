const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
    const browser = await puppeteer.launch({ args: ['--no-sandbox'] });
    const page = await browser.newPage();

    const url = 'file:///' + path.join(__dirname, 'index.html').replace(/\\/g, '/');
    await page.goto(url, { waitUntil: 'load' });

    const parentHTML = await page.evaluate(() => {
        const modal = document.getElementById('project-modal');
        let current = modal.parentElement;
        const parents = [];
        while (current && current !== document.documentElement) {
            parents.push(current.tagName + '#' + current.id + '.' + current.className);
            current = current.parentElement;
        }
        return parents;
    });

    console.log("Modal Parents:", parentHTML);
    await browser.close();
})();
