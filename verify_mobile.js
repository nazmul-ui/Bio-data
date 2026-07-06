const { chromium, devices } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext(devices['iPhone 14 Pro Max']);
  const page = await context.newPage();

  // Navigate to the local file
  const path = `file://${process.cwd()}/index.html`;
  await page.goto(path);

  // Wait for animations
  await page.waitForTimeout(2000);

  // Take a full page screenshot
  await page.screenshot({ path: 'apple_mobile_verification.png', fullPage: true });

  await browser.close();
})();
