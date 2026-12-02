const { chromium } = require('playwright');
(async () => {
  const [page_, width, out, ...rest] = process.argv.slice(2);
  const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const page = await browser.newPage({ viewport: { width: +width, height: 900 }, deviceScaleFactor: 1 });
  await page.goto(`http://localhost:8765/${page_}`, { waitUntil: 'networkidle' });
  // force lazy images
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 50)); } window.scrollTo(0,0); }); await page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {}); await page.waitForTimeout(500); await page.evaluate(() => Promise.race([Promise.all([...document.images].map(i => i.decode().catch(() => {}))), new Promise(r => setTimeout(r, 4000))]));
  await page.evaluate(() => Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 3000))]));
  const dims = await page.evaluate(() => ({ h: document.documentElement.scrollHeight, w: document.documentElement.scrollWidth }));
  console.log(JSON.stringify(dims));
  await page.screenshot({ path: out, fullPage: true });
  await browser.close();
})();
