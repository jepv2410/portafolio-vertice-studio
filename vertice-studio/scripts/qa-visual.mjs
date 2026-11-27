import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";

const require = createRequire(new URL("../frontend/package.json", import.meta.url));
const { chromium } = require("playwright");

const targetUrl = process.argv[2] || "http://localhost:5173";
const outDir = path.resolve(process.cwd(), ".qa-screenshots");
fs.mkdirSync(outDir, { recursive: true });

const viewports = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 390, height: 844 },
];

const browser = await chromium.launch();
let hasErrors = false;

try {
  for (const vp of viewports) {
    const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
    const page = await context.newPage();
    const errors = [];

    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(`console.error: ${msg.text()}`);
    });
    page.on("pageerror", (err) => errors.push(`pageerror: ${err.message}`));

    await page.goto(targetUrl, { waitUntil: "networkidle", timeout: 15000 });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );

    const shotPath = path.join(outDir, `${vp.name}.png`);
    await page.screenshot({ path: shotPath, fullPage: true });

    console.log(
      `[${vp.name.toUpperCase()} ${vp.width}x${vp.height}] overflow=${overflow} errors=${errors.length} shot=${shotPath}`
    );
    if (overflow || errors.length > 0) {
      hasErrors = true;
      errors.forEach((e) => console.error("  ->", e));
    }
    await context.close();
  }
} finally {
  await browser.close();
}

process.exit(hasErrors ? 1 : 0);
