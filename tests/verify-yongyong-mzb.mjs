import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const OUT_DIR = 'C:/Users/user/Desktop/undercover-teams/gemini/work/app/public/screenshots/yongyong-1to1';
fs.mkdirSync(OUT_DIR, { recursive: true });

const BASE = 'http://127.0.0.1:4173';

(async () => {
  const browser = await chromium.launch({ headless: true });
  const ctx = await browser.newContext({
    viewport: { width: 448, height: 920 },
    deviceScaleFactor: 2,
  });
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', (e) => errs.push('PAGEERROR: ' + e.message));
  page.on('console', (m) => {
    if (m.type() === 'error') errs.push('CONSOLE_ERR: ' + m.text());
  });

  // 1) Home Platform Shell
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(700);
  await page.screenshot({ path: path.join(OUT_DIR, '01_home_top_hero.png') });

  // Scroll down home feed to capture recommendation rails & reviews & large editorial cards
  await page.evaluate(() => window.scrollTo(0, 980));
  await page.waitForTimeout(350);
  await page.screenshot({ path: path.join(OUT_DIR, '02_home_rails_and_continue.png') });

  await page.evaluate(() => window.scrollTo(0, 2900));
  await page.waitForTimeout(350);
  await page.screenshot({ path: path.join(OUT_DIR, '03_home_large_cards.png') });

  // Test 2,000원 floating coupon bar -> bottom sheet -> claim coupon
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(250);
  const couponBar = await page.$('#floatingCouponBar, .yy-coupon-bar, [data-coupon-bar]');
  if (couponBar) {
    await couponBar.click();
    await page.waitForTimeout(450);
    await page.screenshot({ path: path.join(OUT_DIR, '04_home_coupon_sheet.png') });
    const claimBtn = await page.$('#btnClaimCoupon, [data-claim-coupon], button:has-text("카카오로 2천원 받기")');
    if (claimBtn) {
      await claimBtn.click();
      await page.waitForTimeout(350);
    }
  }

  // 2) MZ법사 정통사주 Stage 1: /bot/880066/intro
  await page.goto(BASE + '/bot/880066/intro', { waitUntil: 'networkidle' });
  await page.waitForTimeout(700);
  await page.screenshot({ path: path.join(OUT_DIR, '05_mzb_intro_hero.png') });

  await page.evaluate(() => window.scrollTo(0, 720));
  await page.waitForTimeout(350);
  await page.screenshot({ path: path.join(OUT_DIR, '06_mzb_intro_reviews.png') });

  // 3) Click 'MZ 법사에게 풀이 받기' -> Stage 2: /bot/880066/form
  await page.click('#btnStartForm');
  await page.waitForSelector('#chatAskDock input', { timeout: 8000 });
  await page.waitForTimeout(450);
  await page.screenshot({ path: path.join(OUT_DIR, '07_mzb_form_step1_name.png') });

  // Step 1: Name ('김민지')
  await page.fill('#chatAskDock input', '김민지');
  await page.click('#chatAskDock button:has-text("알려주기")');
  await page.waitForSelector('#chatAskDock input[placeholder*="1998"]', { timeout: 8000 });
  await page.waitForTimeout(350);
  await page.screenshot({ path: path.join(OUT_DIR, '08_mzb_form_step2_birth.png') });

  // Step 2: Birthdate ('19980515')
  await page.fill('#chatAskDock input[placeholder*="1998"]', '19980515');
  // If auto-submit didn't fire yet, press Enter or click submit if present
  await page.waitForTimeout(400);
  const sub2 = await page.$('#chatAskDock button:has-text("알려주기")');
  if (sub2 && await sub2.isVisible()) await sub2.click();

  // Step 3: Gender ('여자예요') — verify live Manse-ryeok pillar callout in chat log!
  await page.waitForSelector('#chatAskDock button:has-text("여자예요")', { timeout: 9000 });
  await page.waitForTimeout(350);
  const chatTxt = await page.textContent('#chatLog');
  console.log('MONK SAJU CALLOUT:', chatTxt.replace(/\s+/g, ' ').trim());
  await page.screenshot({ path: path.join(OUT_DIR, '09_mzb_form_step3_saju_callout.png') });
  await page.click('#chatAskDock button:has-text("여자예요")');

  // Step 4: Birth time ('시간은 몰라요' or 10:30)
  await page.waitForSelector('#chatAskDock button:has-text("시간은 몰라요"), #chatAskDock input', { timeout: 8000 });
  const inputs4 = await page.$$('#chatAskDock input');
  if (inputs4.length >= 2) {
    await inputs4[0].fill('10');
    await inputs4[1].fill('30');
    await page.click('#chatAskDock button:has-text("알려주기")');
  } else {
    await page.click('#chatAskDock button:has-text("시간은 몰라요")');
  }

  // Step 5: Love status ('솔로예요')
  await page.waitForSelector('#chatAskDock button:has-text("솔로예요")', { timeout: 8000 });
  await page.click('#chatAskDock button:has-text("솔로예요")');

  // Step 6: Job ('직장 다녀요')
  await page.waitForSelector('#chatAskDock button:has-text("직장 다녀요")', { timeout: 8000 });
  await page.click('#chatAskDock button:has-text("직장 다녀요")');

  // Step 7: Concern
  await page.waitForSelector('#chatAskDock textarea', { timeout: 8000 });
  await page.fill('#chatAskDock textarea', '올해 이직운과 내년에 결혼까지 갈 인연이 들어오는지 궁금해요.');
  await page.waitForTimeout(250);
  await page.click('#chatAskDock button:has-text("알려주기")');

  // Step 8: Phone
  await page.waitForSelector('#chatAskDock input[type="tel"], #chatAskDock input', { timeout: 8000 });
  await page.fill('#chatAskDock input', '01012345678');
  await page.click('#chatAskDock button:has-text("알려주기")');

  // 4) Stage 3: /bot/880066/loading ([ 경 고 ])
  await page.waitForSelector('#stageLoading.is-active, #btnProceedResult:visible', { timeout: 9000 });
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(OUT_DIR, '10_mzb_warning_screen.png') });

  // 5) Stage 4: /bot/880066/result
  await page.click('#btnProceedResult');
  await page.waitForSelector('#stageResult.is-active', { timeout: 8000 });
  await page.waitForTimeout(600);
  await page.screenshot({ path: path.join(OUT_DIR, '11_mzb_result_hero.png') });

  // Scroll to 4-Pillar Natal Board (命式)
  const board = await page.$('.bs-board, #natalBoard, [data-section="natal"]');
  if (board) {
    await board.scrollIntoViewIfNeeded();
    await page.waitForTimeout(350);
    await page.screenshot({ path: path.join(OUT_DIR, '12_mzb_result_natal_board.png') });
  }

  // Scroll to 10-Chapter TOC
  const toc = await page.$('.toc-cards, #tocList, [data-section="toc"]');
  if (toc) {
    await toc.scrollIntoViewIfNeeded();
    await page.waitForTimeout(350);
    await page.screenshot({ path: path.join(OUT_DIR, '13_mzb_result_10chapters_toc.png') });
  }

  // 6) Stage 5: Open Paywall Bottom Sheet
  const payCta = await page.$('#stageResult .btn-peony, #btnOpenPaywall, button:has-text("정통사주 풀이 받기")');
  if (payCta) {
    await payCta.click();
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(OUT_DIR, '14_mzb_paywall_sheet.png') });
  }

  // 7) Return to Home Shell (/) and verify personalized header pill & '이어서 보기' synced to 김민지!
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(OUT_DIR, '15_home_synced_minji.png') });

  console.log('ERRORS COUNT:', errs.length);
  if (errs.length) console.log(errs.join('\n'));
  await browser.close();
})();
