/**
 * Post-build: Next's root layout renders <html lang="en"> for every route.
 * Rewrite the lang attribute of every page under out/zh to zh-CN.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const zhDir = path.join(root, "out", "zh");

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p);
    else if (entry.name.endsWith(".html")) {
      const html = fs.readFileSync(p, "utf8");
      const next = html.replace(/<html lang="en"/, '<html lang="zh-CN"');
      if (next !== html) fs.writeFileSync(p, next);
    }
  }
}

const zhIndex = path.join(root, "out", "zh.html");
for (const file of [zhIndex]) {
  if (fs.existsSync(file)) {
    const html = fs.readFileSync(file, "utf8");
    fs.writeFileSync(file, html.replace(/<html lang="en"/, '<html lang="zh-CN"'));
  }
}
if (fs.existsSync(zhDir)) walk(zhDir);
console.log("fix-html-lang: done");
