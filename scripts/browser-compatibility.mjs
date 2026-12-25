import { chromium, firefox, webkit } from "playwright";

const baseURL = process.env.NOVARA_BASE_URL || "http://127.0.0.1:4173";
const pages = [
  "index.html", "learning-hub.html", "foundation-course.html",
  "foundation-unit-01.html", "lesson-01.html", "learning-studio.html",
  "pilot.html", "privacy.html", "programs.html", "global-learning.html",
  "fardin-ghiasi.html", "fardin-ghiasi-press.html", "official-links.html",
  "project-brief.html", "visano.html", "404.html"
];
const viewports = [
  { name: "small-phone", width: 360, height: 800 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "desktop", width: 1440, height: 900 }
];
const engines = [
  ["Chromium", chromium],
  ["Firefox", firefox],
  ["WebKit", webkit]
];
const failures = [];
let passed = 0;

for (const [engineName, engine] of engines) {
  const browser = await engine.launch({ headless: true });
  for (const viewport of viewports) {
    const context = await browser.newContext({ viewport: { width: viewport.width, height: viewport.height } });
    for (const path of pages) {
      const page = await context.newPage();
      const pageErrors = [];
      page.on("pageerror", error => pageErrors.push(error.message));
      try {
        const response = await page.goto(`${baseURL}/${path}`, { waitUntil: "domcontentloaded", timeout: 20000 });
        if (!response || !response.ok()) {
          failures.push(`${engineName} / ${viewport.name} / ${path}: HTTP ${response?.status() ?? "no response"}`);
        } else {
          await page.waitForTimeout(100);
          const metrics = await page.evaluate(() => {
            const offenders = [...document.querySelectorAll("body *")]
              .map(element => {
                const rect = element.getBoundingClientRect();
                return {
                  tag: element.tagName.toLowerCase(),
                  id: element.id || "",
                  className: typeof element.className === "string" ? element.className : "",
                  left: Math.round(rect.left),
                  right: Math.round(rect.right),
                  width: Math.round(rect.width)
                };
              })
              .filter(item => item.right > window.innerWidth + 2 || item.left < -2)
              .sort((a, b) => b.right - a.right)
              .slice(0, 5);
            return {
              viewportMeta: Boolean(document.querySelector('meta[name="viewport"]')),
              documentWidth: document.documentElement.scrollWidth,
              windowWidth: window.innerWidth,
              bodyVisible: Boolean(document.body && document.body.getBoundingClientRect().height),
              offenders
            };
          });
          if (!metrics.viewportMeta) failures.push(`${engineName} / ${path}: missing viewport meta`);
          if (metrics.documentWidth > metrics.windowWidth + 2) failures.push(`${engineName} / ${viewport.name} / ${path}: horizontal overflow (${metrics.documentWidth}px > ${metrics.windowWidth}px)`);
          if (!metrics.bodyVisible) failures.push(`${engineName} / ${path}: empty or invisible body`);
          for (const error of pageErrors) failures.push(`${engineName} / ${path}: JavaScript error: ${error}`);
          if (metrics.viewportMeta && metrics.documentWidth <= metrics.windowWidth + 2 && metrics.bodyVisible && pageErrors.length === 0) passed++;
        }
      } catch (error) {
        failures.push(`${engineName} / ${viewport.name} / ${path}: ${error.message}`);
      } finally {
        await page.close();
      }
    }
    await context.close();
  }
  await browser.close();
}

console.log(`NOVARA browser checks passed: ${passed}`);
console.log(`NOVARA browser checks failed: ${failures.length}`);
for (const failure of failures) console.error(`FAIL: ${failure}`);
if (failures.length) process.exit(1);
