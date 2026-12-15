// Playwright QA Verification & Screenshot Capture for Soul by Seoul Rebrand + /ads-v2 Emotional Ad Gallery
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createAppServer } from '../server.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const APP_ROOT = path.resolve(__dirname, '..');
const QA_OUT_DIR = path.join(APP_ROOT, 'public', 'screenshots', 'soulbyseoul-v2-qa');
fs.mkdirSync(QA_OUT_DIR, { recursive: true });

const PLAYWRIGHT_ENTRY = 'C:/Users/user/Desktop/New opic/ocanspic-dev/node_modules/playwright/index.mjs';
const { chromium } = await import(pathToFileURL(PLAYWRIGHT_ENTRY).href);

const server = createAppServer();
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const { port } = server.address();
const base = `http://127.0.0.1:${port}`;

const browser = await chromium.launch({ headless: true });

try {
  // 1. Verify /ads-v2, /ads-gallery, /?lang=en, /?lang=id, /?lang=ja, /legal, /spiderweb all return 200 & carry Soul by Seoul branding
  for (const route of ['/ads-v2', '/ads-gallery', '/?lang=en', '/?lang=id', '/?lang=ja', '/legal?lang=en', '/spiderweb']) {
    const resp = await fetch(`${base}${route}`);
    assert.equal(resp.status, 200, `Expected 200 on ${route}, got ${resp.status}`);
    const html = await resp.text();
    assert.ok(html.includes('Soul by Seoul') && html.includes('soulbyseoul.com'), `Missing Soul by Seoul branding on ${route}`);
  }

  const context = await browser.newContext({
    viewport: { width: 1400, height: 1120 },
    deviceScaleFactor: 2,
  });
  const page = await context.newPage();

  // QA Screenshot 1: Night-and-Day Before (Photo 1 Rejected HUD) vs After (Soul by Seoul Soft Emotional Mystery V2)
  await page.goto(`${base}/ads-v2`, { waitUntil: 'networkidle' });
  await page.evaluate(async () => {
    await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 2000))]);
    const cmp = document.getElementById('beforeAfterComparison');
    if (cmp) window.scrollTo(0, Math.max(0, cmp.getBoundingClientRect().top + window.scrollY - 82));
  });
  await page.waitForTimeout(350);

  const shot1 = path.join(QA_OUT_DIR, '01_ads_v2_before_vs_after_comparison.png');
  await page.screenshot({ path: shot1, type: 'png' });
  console.log(`[QA SHOT 1 OK] ${shot1}`);

  // QA Screenshot 2: Localized US (EN) / Indonesia (ID) / Japan (JA) Emotional Mystery Pack Grid on /ads-v2
  await page.evaluate(() => {
    const sec = document.getElementById('fullPackSection');
    if (sec) window.scrollTo(0, Math.max(0, sec.getBoundingClientRect().top + window.scrollY - 82));
  });
  await page.waitForTimeout(350);
  const shot2 = path.join(QA_OUT_DIR, '02_ads_v2_localized_en_id_ja_pack.png');
  await page.screenshot({ path: shot2, type: 'png' });
  console.log(`[QA SHOT 2 OK] ${shot2}`);

  // Verify dynamic GlobalPlatform brand title & logo across EN, ID, JA on Home
  for (const loc of ['en', 'id', 'ja']) {
    await page.goto(`${base}/?lang=${loc}`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(400);
    const title = await page.title();
    const logoText = (await page.textContent('#yyLogoHomeBtn'))?.trim();
    assert.ok(title.includes('Soul by Seoul'), `Expected Soul by Seoul in title for ${loc}, got "${title}"`);
    assert.equal(logoText, 'Soul by Seoul', `Expected logo "Soul by Seoul" for ${loc}, got "${logoText}"`);
    console.log(`[BRAND QA OK] /?lang=${loc} -> logo="${logoText}", title="${title}"`);
  }

  await context.close();
} finally {
  await browser.close();
  server.close();
}
