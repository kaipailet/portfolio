const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

const indexFile = path.join(__dirname, 'index.html');
const assetsDir = path.join(__dirname, 'assets');
let html = fs.readFileSync(indexFile, 'utf8');

(async () => {
    console.log('Launching browser...');
    const browser = await puppeteer.launch({
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    const page = await browser.newPage();
    await page.setViewport({ width: 800, height: 600 });

    const matches = [...html.matchAll(/data-iframe-src="projects\/([^"?]+)\.html[^"]*"/g)];
    const uniqueProjects = [...new Set(matches.map(m => m[1]))];

    for (const proj of uniqueProjects) {
        console.log('Screenshotting ' + proj);
        const url = 'file:///' + path.join(__dirname, 'projects', proj + '.html').replace(/\\/g, '/');
        try {
            await page.goto(url, { waitUntil: 'load', timeout: 10000 });
            await new Promise(r => setTimeout(r, 800)); // wait for 1st frame animation
            const thumbPath = path.join(assetsDir, 'thumb_' + proj + '.png');
            await page.screenshot({ path: thumbPath });
            console.log('Saved ' + thumbPath);
        } catch (e) {
            console.log('Error on ' + proj + ':', e.message);
        }
    }

    await browser.close();

    console.log('Updating index.html...');
    const blocks = html.split('class="case-study-item"');
    for (let i = 1; i < blocks.length; i++) {
        const srcMatch = blocks[i].match(/data-iframe-src="projects\/([^"?]+)\.html/);
        if (srcMatch) {
            const projName = srcMatch[1];
            // Fix index.html img tags pointing to the old thumbs
            blocks[i] = blocks[i].replace(/src="assets\/thumb_[^"]+\.png"/g, `src="assets/thumb_${projName}.png"`);
        }
    }
    html = blocks.join('class="case-study-item"');
    fs.writeFileSync(indexFile, html);
    console.log('index.html updated successfully.');
})();
