// Capture the README screenshots with Playwright.
//
// Requires a running dev server (`npm run dev`) and a seeded database
// (`npm run db:seed`). Override the target with BASE_URL, e.g.
//   BASE_URL=http://localhost:3001 npm run screenshots
//
// Output: docs/screenshots/*.png

import { chromium } from "playwright";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { mkdir } from "node:fs/promises";

const BASE_URL = process.env.BASE_URL ?? "http://localhost:3000";
const DEMO = { username: "admin", password: "admin123" };

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = join(__dirname, "..", "docs", "screenshots");

const VIEWPORT = { width: 1280, height: 800 };
const SCALE = 2;

/** Wait for the page to settle: fonts loaded, paint done, no in-flight nav. */
async function settle(page) {
  await page.waitForLoadState("domcontentloaded");
  await page
    .evaluate(() => document.fonts?.ready)
    .catch(() => {});
  // Hide the Next.js dev-mode indicator so it doesn't show up in screenshots.
  await page
    .addStyleTag({ content: "nextjs-portal { display: none !important; }" })
    .catch(() => {});
  await page.waitForTimeout(600);
}

/** A fresh context pinned to a colour scheme + reduced motion. */
async function makeContext(browser, theme) {
  const context = await browser.newContext({
    viewport: VIEWPORT,
    deviceScaleFactor: SCALE,
    colorScheme: theme,
    reducedMotion: "reduce",
  });
  // next-themes reads an explicit choice from localStorage before first paint,
  // so set it too — this avoids any flash and overrides system detection.
  await context.addInitScript((t) => {
    try {
      window.localStorage.setItem("theme", t);
    } catch {}
  }, theme);
  return context;
}

async function shoot(page, name) {
  const path = join(OUT_DIR, `${name}.png`);
  await page.screenshot({ path });
  console.log(`  ✓ ${name}.png`);
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true });
  console.log(`📸 Capturing screenshots from ${BASE_URL} → docs/screenshots/`);

  const browser = await chromium.launch();

  try {
    // 1. Landing page — dark and light.
    for (const theme of ["dark", "light"]) {
      const context = await makeContext(browser, theme);
      const page = await context.newPage();
      await page.goto(`${BASE_URL}/`, { waitUntil: "domcontentloaded" });
      await settle(page);
      await shoot(page, theme === "dark" ? "home-dark" : "home-light");
      await context.close();
    }

    // 2. Authenticated app — log in once, then capture each section (light).
    const context = await makeContext(browser, "light");
    const page = await context.newPage();

    await page.goto(`${BASE_URL}/login`, { waitUntil: "domcontentloaded" });
    await page.fill("#username", DEMO.username);
    await page.fill("#password", DEMO.password);
    await Promise.all([
      page.waitForURL("**/dashboard", { timeout: 15_000 }),
      page.click('button[type="submit"]'),
    ]);
    await settle(page);
    await shoot(page, "dashboard");

    for (const [route, name] of [
      ["/cds", "cds"],
      ["/orders", "orders"],
      ["/dvds", "dvds"],
    ]) {
      await page.goto(`${BASE_URL}${route}`, { waitUntil: "domcontentloaded" });
      await settle(page);
      await shoot(page, name);
    }

    await context.close();
  } finally {
    await browser.close();
  }

  console.log("✅ Done.");
}

main().catch((error) => {
  console.error("❌ Screenshot capture failed:", error);
  process.exit(1);
});
