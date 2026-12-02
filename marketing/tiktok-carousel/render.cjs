// Renders each slide in slides.html to a 1080×1920 PNG (TikTok photo mode).
// Usage: node render.cjs [--guides]   (--guides shades TikTok's interface zones, for checking only)
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

(async () => {
  const guides = process.argv.includes('--guides');
  const out = path.join(__dirname, guides ? 'guides' : 'png');
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  await page.goto('file://' + path.join(__dirname, 'slides.html') + (guides ? '?guides' : ''));
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
  const slides = await page.$$('.slide');
  for (const [i, s] of slides.entries()) {
    await s.screenshot({ path: path.join(out, `cutroom-${String(i + 1).padStart(2, '0')}.png`) });
  }
  await browser.close();
  console.log(`${slides.length} slides → ${out}`);
})();
