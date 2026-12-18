import { existsSync, readdirSync, statSync } from "node:fs";
import { dirname, join, posix, resolve } from "node:path";

const root = process.cwd();
const htmlFiles = readdirSync(root)
  .filter(name => name.endsWith(".html") && statSync(join(root, name)).isFile())
  .sort();

function fail(message) {
  throw new Error(message);
}

function localTarget(page, rawValue) {
  const value = rawValue.trim();
  if (!value || value.startsWith("#") || value.startsWith("//") ||
      /^(?:[a-z][a-z0-9+.-]*:)/i.test(value)) return null;

  const withoutQuery = value.split(/[?#]/, 1)[0];
  if (!withoutQuery) return null;

  let decoded;
  try {
    decoded = decodeURIComponent(withoutQuery);
  } catch {
    fail(`Invalid URL encoding in ${page}: ${value}`);
  }

  const relative = decoded.startsWith("/")
    ? decoded.slice(1)
    : posix.join(dirname(page), decoded);

  let normalized = posix.normalize(relative);
  if (normalized === "." || decoded.endsWith("/")) normalized = posix.join(normalized, "index.html");
  if (normalized.startsWith("../") || normalized === "..") {
    fail(`Local link escapes repository root in ${page}: ${value}`);
  }
  return normalized;
}

const errors = [];
let checked = 0;

for (const page of htmlFiles) {
  const html = await (await import("node:fs/promises")).readFile(join(root, page), "utf8");
  // Inspect static HTML attributes only. Runtime-generated markup inside inline scripts
  // can contain template strings such as src="assets/" + artwork[index], which are
  // not literal files and must not be treated as static href/src targets. Keep the
  // opening script tag so a real external script src is still validated.
  const staticMarkup = html.replace(/(<script\b[^>]*>)[\s\S]*?<\/script\s*>/gi, "$1");
  const attributes = [...staticMarkup.matchAll(/\b(?:href|src)\s*=\s*(["'])(.*?)\1/gi)];

  for (const match of attributes) {
    const target = localTarget(page, match[2]);
    if (target === null) continue;
    checked += 1;
    const absolute = resolve(root, target);
    if (!absolute.startsWith(root + "/") && absolute !== root) {
      errors.push(`${page}: link escapes repository root: ${match[2]}`);
    } else if (!existsSync(absolute) || !statSync(absolute).isFile()) {
      errors.push(`${page}: missing local target ${match[2]} (expected ${target})`);
    }
  }
}

const sitemapPath = join(root, "sitemap.xml");
if (existsSync(sitemapPath)) {
  const sitemap = await (await import("node:fs/promises")).readFile(sitemapPath, "utf8");
  const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1].trim());
  if (urls.length === 0) errors.push("sitemap.xml contains no <loc> entries.");

  for (const url of urls) {
    let parsed;
    try {
      parsed = new URL(url);
    } catch {
      errors.push(`Invalid sitemap URL: ${url}`);
      continue;
    }
    if (parsed.origin !== "https://fardinghiasi-art.github.io" ||
        !parsed.pathname.startsWith("/novara-education-platform/")) {
      errors.push(`Unexpected sitemap origin or path: ${url}`);
      continue;
    }
    const path = parsed.pathname.slice("/novara-education-platform/".length) || "index.html";
    const target = decodeURIComponent(path);
    const absolute = resolve(root, target);
    if (!absolute.startsWith(root + "/") || !existsSync(absolute) || !statSync(absolute).isFile()) {
      errors.push(`Sitemap URL has no repository file: ${url}`);
    }
  }
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exitCode = 1;
} else {
  console.log(`Validated ${checked} local HTML href/src references and sitemap entries across ${htmlFiles.length} pages.`);
}
