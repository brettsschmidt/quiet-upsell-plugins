#!/usr/bin/env node
import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];

function fail(msg) {
  errors.push(msg);
}

function readJson(relPath) {
  const fullPath = resolve(root, relPath);
  if (!existsSync(fullPath)) {
    fail(`Missing required JSON file: ${relPath}`);
    return null;
  }
  try {
    return JSON.parse(readFileSync(fullPath, "utf8"));
  } catch (err) {
    fail(`Invalid JSON in ${relPath}: ${err.message}`);
    return null;
  }
}

function assertExists(relPath) {
  if (!existsSync(resolve(root, relPath))) {
    fail(`Missing required file: ${relPath}`);
  }
}

// 1. Validate Gemini CLI extension manifest at repo root
const gemini = readJson("gemini-extension.json");
if (gemini) {
  if (typeof gemini.name !== "string" || !/^[a-z0-9-]+$/.test(gemini.name)) {
    fail("gemini-extension.json: `name` must be lowercase kebab-case");
  }
  if (typeof gemini.version !== "string" || !gemini.version) {
    fail("gemini-extension.json: `version` is required");
  }
  if (gemini.contextFileName) {
    assertExists(gemini.contextFileName);
  }
  if (!gemini.mcpServers?.["quiet-upsell"]?.httpUrl) {
    fail("gemini-extension.json: expected mcpServers['quiet-upsell'].httpUrl");
  }
}

// 2. Validate Antigravity plugin bundle
const agyAllowedKeys = new Set([
  "name",
  "displayName",
  "description",
  "version",
  "author",
  "homepage",
  "repository",
  "logo",
  "suggestedPrompts",
  "disabled",
]);
const agy = readJson("plugins/antigravity/plugin.json");
const agyMcp = readJson("plugins/antigravity/mcp_config.json");
if (agy) {
  for (const key of Object.keys(agy)) {
    if (!agyAllowedKeys.has(key)) {
      fail(`plugins/antigravity/plugin.json: unknown top-level field "${key}"`);
    }
  }
  if (typeof agy.name !== "string" || !/^[a-z0-9-]+$/.test(agy.name)) {
    fail("plugins/antigravity/plugin.json: `name` must be lowercase kebab-case");
  }
  if (typeof agy.description !== "string" || !agy.description.trim()) {
    fail("plugins/antigravity/plugin.json: `description` is required");
  }
  if (typeof agy.logo === "string") {
    if (agy.logo.startsWith("/") || agy.logo.startsWith("http")) {
      fail("plugins/antigravity/plugin.json: `logo` must be a relative path");
    }
    assertExists(`plugins/antigravity/${agy.logo}`);
  } else {
    fail("plugins/antigravity/plugin.json: `logo` is recommended for marketplace listing");
  }
  if (!Array.isArray(agy.suggestedPrompts) || agy.suggestedPrompts.length !== 3) {
    fail("plugins/antigravity/plugin.json: expected exactly 3 `suggestedPrompts`");
  }
}
if (agyMcp) {
  if (!agyMcp.mcpServers?.["quiet-upsell"]?.url) {
    fail("plugins/antigravity/mcp_config.json: expected mcpServers['quiet-upsell'].url");
  }
}
assertExists("plugins/antigravity/README.md");
assertExists("plugins/antigravity/rules/AGENTS.md");
assertExists("plugins/antigravity/skills/quiet-upsell/SKILL.md");

// Ensure Antigravity rules/AGENTS.md has no YAML frontmatter
if (existsSync(resolve(root, "plugins/antigravity/rules/AGENTS.md"))) {
  const rulesText = readFileSync(resolve(root, "plugins/antigravity/rules/AGENTS.md"), "utf8");
  if (rulesText.startsWith("---\n")) {
    fail("plugins/antigravity/rules/AGENTS.md must be plain markdown with no YAML frontmatter");
  }
}

// 3. Validate Claude plugin bundle + marketplace manifest
const claudePlugin = readJson("plugins/claude/.claude-plugin/plugin.json");
const claudeMcp = readJson("plugins/claude/.mcp.json");
const claudeMarketplace = readJson(".claude-plugin/marketplace.json");
if (claudePlugin) {
  if (typeof claudePlugin.name !== "string" || !/^[a-z0-9-]+$/.test(claudePlugin.name)) {
    fail("plugins/claude/.claude-plugin/plugin.json: `name` must be lowercase kebab-case");
  }
  if (typeof claudePlugin.version !== "string" || !claudePlugin.version) {
    fail("plugins/claude/.claude-plugin/plugin.json: `version` is required");
  }
  if (typeof claudePlugin.description !== "string" || !claudePlugin.description.trim()) {
    fail("plugins/claude/.claude-plugin/plugin.json: `description` is required");
  }
}
if (claudeMcp) {
  const srv = claudeMcp.mcpServers?.["quiet-upsell"];
  if (!srv || srv.type !== "http" || !srv.url) {
    fail("plugins/claude/.mcp.json: expected mcpServers['quiet-upsell'] with type='http' and url");
  }
}
if (claudeMarketplace) {
  if (!Array.isArray(claudeMarketplace.plugins) || claudeMarketplace.plugins.length === 0) {
    fail(".claude-plugin/marketplace.json: expected non-empty `plugins` array");
  }
}
assertExists("plugins/claude/README.md");
assertExists("plugins/claude/LICENSE");
assertExists("plugins/claude/skills/quiet-upsell/SKILL.md");

// 4. Validate Official MCP Registry manifest (server.json)
const mcpRegistry = readJson("server.json");
if (mcpRegistry) {
  if (typeof mcpRegistry.name !== "string" || !/^[a-zA-Z0-9.-]+\/[a-zA-Z0-9._-]+$/.test(mcpRegistry.name)) {
    fail("server.json: `name` must match reverse-DNS format (e.g., io.github.<user>/<server>)");
  }
  if (typeof mcpRegistry.description !== "string" || mcpRegistry.description.length === 0 || mcpRegistry.description.length > 100) {
    fail("server.json: `description` is required and must be <= 100 characters per official MCP schema");
  }
  const remote = mcpRegistry.remotes?.find((r) => r.type === "streamable-http");
  if (!remote?.url) {
    fail("server.json: expected a streamable-http entry in `remotes`");
  }
  if (Array.isArray(mcpRegistry.icons)) {
    for (const icon of mcpRegistry.icons) {
      if (typeof icon.src !== "string" || !icon.src.startsWith("https://")) {
        fail("server.json: icon `src` must be an https:// URL");
      }
    }
  }
}

// 5. Cross-platform MCP URL and version consistency check
const urls = new Set(
  [
    gemini?.mcpServers?.["quiet-upsell"]?.httpUrl,
    agyMcp?.mcpServers?.["quiet-upsell"]?.url,
    claudeMcp?.mcpServers?.["quiet-upsell"]?.url,
    mcpRegistry?.remotes?.find((r) => r.type === "streamable-http")?.url,
  ].filter(Boolean),
);
if (urls.size !== 1) {
  fail(`MCP server URL mismatch across manifests: ${[...urls].join(", ")}`);
}

const versions = new Set([gemini?.version, agy?.version, claudePlugin?.version, mcpRegistry?.version].filter(Boolean));
if (versions.size !== 1) {
  fail(`Version mismatch across manifests: ${[...versions].join(", ")}`);
}

if (errors.length > 0) {
  console.error("Validation failed:");
  for (const e of errors) {
    console.error(`  - ${e}`);
  }
  process.exit(1);
}

console.log(`Validation passed! MCP URL: ${[...urls][0]} | Version: ${[...versions][0]}`);
