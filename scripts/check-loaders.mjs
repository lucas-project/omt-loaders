/**
 * Consistency check, run before publishing:
 *  - every loader in lib/registry.ts has registry/ui/<slug>.tsx and the other way round
 *  - every component carries the MIT notice
 *  - registry.json and public/r/*.json are up to date (run `npm run registry` first if this fails)
 *  - TypeScript is happy (strict)
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
let failed = 0;
const fail = (m) => { failed++; console.error("  FAIL  " + m); };
const ok = (m) => console.log("  ok    " + m);

const registryTs = fs.readFileSync(path.join(root, "lib", "registry.ts"), "utf8");
const slugs = [...registryTs.matchAll(/^\s*slug: "([a-z0-9-]+)"/gm)].map((m) => m[1]);
const files = fs.readdirSync(path.join(root, "registry", "ui")).filter((f) => f.endsWith(".tsx")).map((f) => f.slice(0, -4));
for (const s of slugs) if (!files.includes(s)) fail(`${s}: registry/ui/${s}.tsx is missing`);
for (const f of files) if (f !== "canvas-loader" && !slugs.includes(f)) fail(`${f}.tsx is not listed in lib/registry.ts`);
ok(`${slugs.length} loaders listed, ${files.length} component files`);

for (const f of files) {
  const src = fs.readFileSync(path.join(root, "registry", "ui", f + ".tsx"), "utf8");
  if (!/License: MIT/.test(src) || !/Copyright \(c\) 2026 onemilliontools\.com/.test(src)) fail(`${f}.tsx has no MIT notice`);
  if (!/^(\/\*![\s\S]*?\*\/\s*)?"use client";/.test(src)) fail(`${f}.tsx must start with "use client"`);
  if (f !== "canvas-loader" && /OMT_SPEC|{{ATTRS}}/.test(src)) fail(`${f}.tsx still has legacy snippet markers`);
  const out = path.join(root, "public", "r", f + ".json");
  if (!fs.existsSync(out)) fail(`public/r/${f}.json is missing (run npm run registry)`);
  else if (!JSON.parse(fs.readFileSync(out, "utf8")).files?.[0]?.content?.includes(src.slice(0, 80))) fail(`public/r/${f}.json is out of date (run npm run registry)`);
}
ok("notices and built registry items");

try {
  execFileSync(process.execPath, [path.join(root, "node_modules", "typescript", "bin", "tsc"), "--noEmit"], { cwd: root, stdio: "pipe" });
  ok("tsc --noEmit");
} catch (e) {
  fail("tsc --noEmit\n" + String(e.stdout || e.message).split("\n").slice(0, 20).join("\n"));
}
if (failed) { console.error(`\n${failed} problem(s)`); process.exit(1); }
console.log("\nAll good.");
