import { readdirSync, readFileSync, writeFileSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const root = process.cwd();
const temp = mkdtempSync(join(tmpdir(), "novara-inline-js-"));
let checked = 0;
const failures = [];

try {
  for (const page of readdirSync(root).filter(name => name.endsWith(".html")).sort()) {
    const html = readFileSync(join(root, page), "utf8");
    const blocks = [...html.matchAll(/<script\\b([^>]*)>([\\s\\S]*?)<\\/script\\s*>/gi)];
    for (let index = 0; index < blocks.length; index += 1) {
      const attributes = blocks[index][1];
      const source = blocks[index][2];
      if (/\\bsrc\\s*=/.test(attributes) || /application\\/(?:ld\\+)?json/i.test(attributes) || !source.trim()) continue;
      const file = join(temp, page.replace(/[^a-z0-9_-]/gi, "_") + "-" + index + ".js");
      writeFileSync(file, source, "utf8");
      const result = spawnSync(process.execPath, ["--check", file], { encoding: "utf8" });
      checked += 1;
      if (result.status !== 0) failures.push(page + " inline script " + (index + 1) + ":\\n" + (result.stderr || result.stdout));
    }
  }
} finally {
  rmSync(temp, { recursive: true, force: true });
}

if (failures.length) {
  console.error(failures.join("\\n"));
  process.exitCode = 1;
} else {
  console.log("Validated JavaScript syntax in " + checked + " inline page scripts.");
}
