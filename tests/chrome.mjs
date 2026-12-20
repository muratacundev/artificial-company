import { after } from 'node:test';
import { chromium } from 'playwright-core';

// Share only the process. Each user gets a fresh cookie jar, storage and routes.
const browsers = new Map();
after(async () => {
  await Promise.all([...browsers.values()].map(browser => browser.close()));
});

export async function testContext(t, { webgl = false, ...options }) {
  let browser = browsers.get(webgl);
  if (!browser?.isConnected()) {
    browser = await chromium.launch({
      ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' }),
      // Use the app's software renderer unless we need to exercise WebGL itself.
      args: webgl ? ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] : ['--disable-webgl'],
    });
    browsers.set(webgl, browser);
  }
  const context = await browser.newContext(options);
  t.after(() => context.close());
  return context;
}

export async function testPage(t, options) {
  const context = await testContext(t, options);
  return context.newPage();
}
