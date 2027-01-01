#!/usr/bin/env node
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const checkOnly = process.argv.includes("--check");

const syncPairs = [
  ["skills/quiet-upsell/SKILL.md", "plugins/antigravity/skills/quiet-upsell/SKILL.md"],
  ["skills/quiet-upsell/SKILL.md", "plugins/claude/skills/quiet-upsell/SKILL.md"],
  ["GEMINI.md", "plugins/antigravity/rules/AGENTS.md"],
  ["assets/logo.svg", "plugins/antigravity/assets/logo.svg"],
  ["assets/logo.svg", "plugins/openai/assets/logo.svg"],
  ["assets/logo.svg", "plugins/openai/assets/icon.svg"],
  ["LICENSE", "plugins/claude/LICENSE"],
  ["LICENSE", "plugins/openai/LICENSE"],
];

let drifted = false;

for (const [srcRel, destRel] of syncPairs) {
  const srcPath = resolve(root, srcRel);
  const destPath = resolve(root, destRel);
  const srcContent = readFileSync(srcPath, "utf8");
  let destContent = null;
  try {
    destContent = readFileSync(destPath, "utf8");
  } catch {
    destContent = null;
  }

  if (destContent !== srcContent) {
    if (checkOnly) {
      console.error(`DRIFT: ${destRel} does not match ${srcRel}`);
      drifted = true;
    } else {
      mkdirSync(dirname(destPath), { recursive: true });
      writeFileSync(destPath, srcContent, "utf8");
      console.log(`Synced ${srcRel} -> ${destRel}`);
    }
  }
}

if (checkOnly) {
  if (drifted) {
    console.error("Run `node scripts/sync-shared.mjs` to update synced plugin files.");
    process.exit(1);
  }
  console.log("All synced plugin files are up to date.");
}
