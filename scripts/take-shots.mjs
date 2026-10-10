import { chromium } from "playwright";

async function main() {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await page.waitForTimeout(1000);

  // Hero screenshot
  await page.screenshot({ path: "screenshots/updated_hero_title.png" });

  // Scroll to about
  const aboutElem = await page.$("#about");
  if (aboutElem) {
    await aboutElem.scrollIntoViewIfNeeded();
    await page.waitForTimeout(600);
    await page.screenshot({ path: "screenshots/updated_about_card.png" });
  }

  await browser.close();
  console.log("Screenshots captured successfully!");
}

main().catch(console.error);
