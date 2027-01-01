#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { mkdirSync, rmSync, statSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const srcDir = resolve(root, "plugins/openai");
const distDir = resolve(root, "dist");
const outZip = resolve(distDir, "quiet-upsell-chatgpt-plugin.zip");
const checkOnly = process.argv.includes("--check");

const expectedEntries = [
  "plugin.json",
  "mcp.json",
  "LICENSE",
  "README.md",
  "assets/icon.svg",
  "assets/logo.svg",
  "skills/quiet-upsell/SKILL.md",
];

mkdirSync(distDir, { recursive: true });
rmSync(outZip, { force: true });

execFileSync(
  "zip",
  [
    "-r",
    "-X",
    "-q",
    outZip,
    "plugin.json",
    "mcp.json",
    "LICENSE",
    "README.md",
    "assets",
    "skills",
    "-x",
    "*.DS_Store",
    "__MACOSX/*",
  ],
  { cwd: srcDir, stdio: "inherit" },
);

const listing = execFileSync("unzip", ["-Z1", outZip], { encoding: "utf8" })
  .split(/\r?\n/)
  .filter(Boolean);

const missing = expectedEntries.filter((entry) => !listing.includes(entry));
const forbidden = listing.filter(
  (entry) =>
    entry.includes(".DS_Store") ||
    entry.startsWith("/") ||
    entry.includes("..") ||
    entry.includes("\\") ||
    entry.startsWith("__MACOSX"),
);

if (missing.length > 0 || forbidden.length > 0) {
  if (missing.length > 0) console.error("Missing archive entries:", missing.join(", "));
  if (forbidden.length > 0) console.error("Forbidden archive entries:", forbidden.join(", "));
  process.exit(1);
}

const sizeBytes = statSync(outZip).size;
if (checkOnly) {
  rmSync(outZip, { force: true });
  console.log(`OpenAI plugin ZIP check passed (${listing.length} entries, ${sizeBytes} bytes).`);
} else {
  console.log(`Built ${outZip} (${listing.length} entries, ${sizeBytes} bytes).`);
}
