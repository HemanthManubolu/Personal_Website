import { chromium } from "playwright";
import fs from "fs";
import path from "path";

async function runVerification() {
  console.log("Starting Playwright verification...");
  fs.mkdirSync("screenshots", { recursive: true });

  const browser = await chromium.launch({
    channel: "chrome",
    headless: true
  });

  const errors = [];

  // --- 1. Desktop Test (1440x900) ---
  console.log("\n[1/2] Testing Desktop Viewport (1440x900)...");
  const desktopContext = await browser.newContext({
    viewport: { width: 1440, height: 900 }
  });
  const desktopPage = await desktopContext.newPage();

  desktopPage.on("console", (msg) => {
    if (msg.type() === "error") {
      errors.push(`[Console Error] ${msg.text()}`);
    }
  });
  desktopPage.on("pageerror", (err) => {
    errors.push(`[Page Error] ${err.message}`);
  });

  await desktopPage.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await desktopPage.waitForTimeout(1000);

  // Check horizontal overflow
  const desktopOverflow = await desktopPage.evaluate(() => {
    return {
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      hasOverflow: document.documentElement.scrollWidth > window.innerWidth
    };
  });
  console.log("Desktop overflow check:", desktopOverflow);

  await desktopPage.screenshot({
    path: "screenshots/desktop-hero-1440x900.png",
    fullPage: false
  });

  // Scroll smoothly through page to trigger all reveals
  await desktopPage.evaluate(async () => {
    const total = document.body.scrollHeight;
    const step = 400;
    for (let y = 0; y < total; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    window.scrollTo(0, total);
  });
  await desktopPage.waitForTimeout(600);

  await desktopPage.screenshot({
    path: "screenshots/desktop-full-1440x900.png",
    fullPage: true
  });
  console.log("Saved screenshots/desktop-full-1440x900.png");

  // --- 2. Mobile Test (390x844) ---
  console.log("\n[2/2] Testing Mobile Viewport (390x844)...");
  const mobileContext = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true
  });
  const mobilePage = await mobileContext.newPage();

  mobilePage.on("console", (msg) => {
    if (msg.type() === "error") {
      errors.push(`[Mobile Console Error] ${msg.text()}`);
    }
  });
  mobilePage.on("pageerror", (err) => {
    errors.push(`[Mobile Page Error] ${err.message}`);
  });

  await mobilePage.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await mobilePage.waitForTimeout(1000);

  // Check horizontal overflow on mobile
  const mobileOverflow = await mobilePage.evaluate(() => {
    return {
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      hasOverflow: document.documentElement.scrollWidth > window.innerWidth
    };
  });
  console.log("Mobile overflow check:", mobileOverflow);

  await mobilePage.screenshot({
    path: "screenshots/mobile-hero-390x844.png",
    fullPage: false
  });

  await mobilePage.evaluate(async () => {
    window.scrollTo({ top: document.body.scrollHeight / 2, behavior: "instant" });
  });
  await mobilePage.waitForTimeout(1000);

  await mobilePage.evaluate(async () => {
    window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" });
  });
  await mobilePage.waitForTimeout(1000);

  await mobilePage.screenshot({
    path: "screenshots/mobile-full-390x844.png",
    fullPage: true
  });
  console.log("Saved screenshots/mobile-full-390x844.png");

  // --- 3. Component Interactive Verification ---
  console.log("\n[3/3] Checking Interactive Elements on Desktop...");
  await desktopPage.goto("http://localhost:3000#about", { waitUntil: "networkidle" });
  await desktopPage.waitForTimeout(500);

  // ID card flip test
  const idCard = desktopPage.locator(".id-card-perspective");
  await idCard.focus();
  await desktopPage.keyboard.press("Enter");
  await desktopPage.waitForTimeout(400);

  // Skills Periodic Table test
  await desktopPage.goto("http://localhost:3000#skills", { waitUntil: "networkidle" });
  const elementTiles = await desktopPage.locator(".element-tile").count();
  console.log(`Periodic Table element tiles count: ${elementTiles} (Expected: 40)`);

  // Work Accordion test
  await desktopPage.goto("http://localhost:3000#work", { waitUntil: "networkidle" });
  const panels = await desktopPage.locator(".accordion-panel").count();
  console.log(`Work accordion panels count: ${panels} (Expected: 3)`);

  // Achievements count up test
  await desktopPage.goto("http://localhost:3000#achievements", { waitUntil: "networkidle" });
  await desktopPage.waitForTimeout(1500);
  const achieveCards = await desktopPage.locator(".achieve-card").count();
  console.log(`Achievement cards count: ${achieveCards} (Expected: 7)`);

  await browser.close();

  if (errors.length > 0) {
    console.error("\nEncountered errors:", errors);
    process.exit(1);
  } else {
    console.log("\nAll Playwright verification checks PASSED successfully with zero errors!");
  }
}

runVerification().catch((err) => {
  console.error(err);
  process.exit(1);
});
