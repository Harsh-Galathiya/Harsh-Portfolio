const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const path = require('node:path');
const baseUrl = process.env.NAVIGATION_TEST_URL || 'http://127.0.0.1:3011';

(async () => {
  const browser = await chromium.launch({ headless: true, channel: 'msedge', timeout: 15000 });
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(baseUrl);
    await page.locator('.navigation-loader-layer').waitFor({ state: 'hidden' });
    await page.locator('a[href="#hiring"]').click();
    await page.locator('.navigation-loader').waitFor({ state: 'visible' });
    await page.screenshot({ path: path.join(__dirname, '../docs/loader-desktop.png') });
    await page.locator('.navigation-loader-layer').waitFor({ state: 'hidden' });
    assert.equal(new URL(page.url()).hash, '#hiring');
    assert.equal(await page.evaluate(() => document.activeElement.id), 'hiring');
    await page.locator('header a[href="/work"]').click();
    await page.locator('.navigation-loader').waitFor({ state: 'visible' });
    await page.waitForURL('**/work');
    await page.locator('.navigation-loader-layer').waitFor({ state: 'hidden' });
    assert.equal(await page.evaluate(() => document.activeElement.id), 'main-content');
    await page.goBack();
    await page.locator('.navigation-loader-layer').waitFor({ state: 'hidden' });
    assert.equal(new URL(page.url()).pathname, '/');
    await page.setViewportSize({ width: 390, height: 844 });
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.locator('a[href="#hiring"]').click();
    await page.locator('.navigation-loader').waitFor({ state: 'visible' });
    await page.screenshot({ path: path.join(__dirname, '../docs/loader-mobile.png') });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    await page.locator('.navigation-loader-layer').waitFor({ state: 'hidden' });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(`${baseUrl}/work`);
    await page.locator('.navigation-loader-layer').waitFor({ state: 'hidden' });
    await page.locator('header button[aria-controls="mobile-navigation"]').click();
    await page.locator('#mobile-navigation a[href="/about"]').click();
    await page.waitForURL('**/about');
    await page.locator('.navigation-loader-layer').waitFor({ state: 'hidden' });
    assert.deepEqual(errors, []);
    console.log('Passed: page navigation, section links, focus restoration, history, mobile layout, reduced motion, and browser errors.');
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exit(1); });

