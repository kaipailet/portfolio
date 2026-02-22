const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
    const browser = await puppeteer.launch({ args: ['--no-sandbox'] });
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 720 });

    // Listen for console logs
    page.on('console', msg => console.log('PAGE LOG:', msg.text()));

    const url = 'file:///' + path.join(__dirname, 'index.html').replace(/\\/g, '/');
    await page.goto(url, { waitUntil: 'networkidle0' });

    // Move mouse to trigger particle interaction near the center of the canvas
    await page.mouse.move(640, 360);
    await new Promise(r => setTimeout(r, 1000));
    await page.mouse.move(640, 200);
    await new Promise(r => setTimeout(r, 500));

    await page.screenshot({ path: 'hero_particle_debug.webp', type: 'webp' });

    console.log("Saved hero_particle_debug.webp");
    await browser.close();
})();
