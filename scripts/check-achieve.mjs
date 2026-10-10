import { chromium } from "playwright";

async function main() {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });

  const section = await page.$("#achievements");
  const box = await section.boundingBox();
  // Scroll to start of achievements section
  await page.evaluate((top) => window.scrollTo(0, top + 100), box.y);
  await page.waitForTimeout(600);
  await page.screenshot({ path: "screenshots/achieve_card1_check.png" });

  // Scroll to middle of achievements
  await page.evaluate((top) => window.scrollTo(0, top + 1500), box.y);
  await page.waitForTimeout(600);
  await page.screenshot({ path: "screenshots/achieve_mid_check.png" });

  // Scroll to end of achievements (card 06)
  await page.evaluate((top) => window.scrollTo(0, top + 3000), box.y);
  await page.waitForTimeout(600);
  await page.screenshot({ path: "screenshots/achieve_end_check.png" });

  await browser.close();
  console.log("Achievement check screenshots taken!");
}

main().catch(console.error);
