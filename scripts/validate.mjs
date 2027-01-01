#!/usr/bin/env node
import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];

const OPENAI_CATEGORIES = new Set([
  "Productivity",
  "Creativity",
  "Developer Tools",
  "Business & Operations",
  "Data & Analytics",
  "Communication",
  "Education & Research",
  "Security",
  "Finance",
  "Healthcare",
  "Travel",
  "Entertainment",
  "Other",
]);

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
    return false;
  }
  return true;
}

function assertHttpsUrl(value, label) {
  if (typeof value !== "string" || !value.startsWith("https://") || value.length > 1024) {
    fail(`${label}: must be an https:// URL (<= 1024 chars)`);
    return;
  }
  try {
    const parsed = new URL(value);
    if (!parsed.hostname || parsed.username || parsed.password) {
      fail(`${label}: invalid HTTPS URL "${value}"`);
    }
  } catch {
    fail(`${label}: malformed URL "${value}"`);
  }
}

function assertSquareSvg(relPath, label) {
  if (!assertExists(relPath)) return;
  const svg = readFileSync(resolve(root, relPath), "utf8");
  if (!svg.trim().startsWith("<svg")) {
    fail(`${label}: root element must be <svg>`);
    return;
  }
  const widthMatch = /\bwidth="(\d+(?:\.\d+)?)"/.exec(svg);
  const heightMatch = /\bheight="(\d+(?:\.\d+)?)"/.exec(svg);
  if (!widthMatch || !heightMatch) {
    fail(`${label}: SVG must define numeric width and height attributes without units`);
    return;
  }
  const w = Number(widthMatch[1]);
  const h = Number(heightMatch[1]);
  if (!Number.isFinite(w) || !Number.isFinite(h) || w !== h || w < 48) {
    fail(`${label}: SVG must be square and at least 48x48 (found ${w}x${h})`);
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
    assertSquareSvg(`plugins/antigravity/${agy.logo}`, "plugins/antigravity logo");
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

// 4. Validate OpenAI (ChatGPT & Codex) portable Agent Plugins bundle + repo marketplace
const openaiPlugin = readJson("plugins/openai/plugin.json");
const openaiMcp = readJson("plugins/openai/mcp.json");
const openaiMarketplace = readJson(".agents/plugins/marketplace.json");

if (openaiPlugin) {
  if (openaiPlugin.$schema !== "https://agent-plugins.org/schemas/1.1.0/plugin.schema.json") {
    fail("plugins/openai/plugin.json: expected Agent Plugins 1.1.0 `$schema`");
  }
  if (typeof openaiPlugin.name !== "string" || !/^[a-z0-9][a-z0-9_-]{0,63}$/.test(openaiPlugin.name)) {
    fail("plugins/openai/plugin.json: `name` must be ASCII kebab/snake case <= 64 chars");
  }
  if (typeof openaiPlugin.version !== "string" || !/^\d+\.\d+\.\d+/.test(openaiPlugin.version)) {
    fail("plugins/openai/plugin.json: `version` must be a semantic version");
  }
  const iface = openaiPlugin.extensions?.["com.openai"]?.interface;
  if (!iface || typeof iface !== "object") {
    fail("plugins/openai/plugin.json: missing `extensions['com.openai'].interface`");
  } else {
    if (typeof iface.displayName !== "string" || !iface.displayName.trim() || iface.displayName.length > 30) {
      fail("plugins/openai/plugin.json: `interface.displayName` is required and must be <= 30 chars");
    }
    if (
      typeof iface.shortDescription !== "string" ||
      !iface.shortDescription.trim() ||
      iface.shortDescription.length > 30 ||
      iface.shortDescription.includes("\n")
    ) {
      fail(
        `plugins/openai/plugin.json: interface.shortDescription must be single-line and <= 30 chars (got ${iface.shortDescription?.length ?? 0})`,
      );
    }
    if (
      typeof iface.longDescription !== "string" ||
      !iface.longDescription.trim() ||
      iface.longDescription.length > 4000
    ) {
      fail("plugins/openai/plugin.json: `interface.longDescription` is required and must be <= 4000 chars");
    }
    if (typeof iface.developerName !== "string" || !iface.developerName.trim() || iface.developerName.length > 80) {
      fail("plugins/openai/plugin.json: `interface.developerName` is required and must be <= 80 chars");
    }
    if (!OPENAI_CATEGORIES.has(iface.category)) {
      fail(`plugins/openai/plugin.json: unsupported interface.category "${iface.category}"`);
    }
    if (!Array.isArray(iface.capabilities) || iface.capabilities.length === 0 || iface.capabilities.length > 20) {
      fail("plugins/openai/plugin.json: `interface.capabilities` must contain 1..20 items");
    }
    assertHttpsUrl(iface.websiteURL, "plugins/openai/plugin.json interface.websiteURL");
    assertHttpsUrl(iface.supportURL, "plugins/openai/plugin.json interface.supportURL");
    assertHttpsUrl(iface.privacyPolicyURL, "plugins/openai/plugin.json interface.privacyPolicyURL");
    assertHttpsUrl(iface.termsOfServiceURL, "plugins/openai/plugin.json interface.termsOfServiceURL");

    for (const colorKey of ["brandColor", "brandColorDark"]) {
      if (iface[colorKey] && !/^#[0-9A-Fa-f]{6}$/.test(iface[colorKey])) {
        fail(`plugins/openai/plugin.json: interface.${colorKey} must be a 6-digit hex color`);
      }
    }
    if (typeof iface.logo !== "string" || !iface.logo.startsWith("./")) {
      fail("plugins/openai/plugin.json: `interface.logo` must start with `./`");
    } else {
      assertSquareSvg(`plugins/openai/${iface.logo.slice(2)}`, "plugins/openai interface.logo");
    }
    if (typeof iface.composerIcon !== "string" || !iface.composerIcon.startsWith("./")) {
      fail("plugins/openai/plugin.json: `interface.composerIcon` must start with `./`");
    } else {
      assertSquareSvg(`plugins/openai/${iface.composerIcon.slice(2)}`, "plugins/openai interface.composerIcon");
    }
    if (!Array.isArray(iface.defaultPrompt) || iface.defaultPrompt.length === 0 || iface.defaultPrompt.length > 3) {
      fail("plugins/openai/plugin.json: `interface.defaultPrompt` must have 1..3 prompts");
    } else {
      const seenPrompts = new Set();
      for (const p of iface.defaultPrompt) {
        if (typeof p !== "string" || !p.trim() || p.length > 128 || p.includes("\n") || p.includes("@")) {
          fail(`plugins/openai/plugin.json: invalid defaultPrompt "${p}"`);
        }
        const norm = p.trim().replace(/\s+/g, " ").toLowerCase();
        if (seenPrompts.has(norm)) fail(`plugins/openai/plugin.json: duplicate defaultPrompt "${p}"`);
        seenPrompts.add(norm);
      }
    }
  }
}

if (openaiMcp) {
  if (openaiMcp.$schema !== "https://agent-plugins.org/schemas/1.1.0/mcp.schema.json") {
    fail("plugins/openai/mcp.json: expected Agent Plugins 1.1.0 `$schema`");
  }
  const srv = openaiMcp.mcpServers?.["quiet-upsell"];
  if (!srv || srv.type !== "streamable-http" || typeof srv.url !== "string") {
    fail("plugins/openai/mcp.json: expected mcpServers['quiet-upsell'] with type='streamable-http' and url");
  } else {
    assertHttpsUrl(srv.url, "plugins/openai/mcp.json mcpServers['quiet-upsell'].url");
    if (srv.headers && Object.keys(srv.headers).length > 0) {
      fail("plugins/openai/mcp.json: public remote MCP submissions must not include nonempty headers");
    }
    const auth = srv.extensions?.["com.openai"]?.auth;
    if (!auth || auth.type !== "oauth") {
      fail("plugins/openai/mcp.json: expected extensions['com.openai'].auth.type = 'oauth'");
    } else {
      assertHttpsUrl(auth.authorizationUrl, "plugins/openai/mcp.json auth.authorizationUrl");
      assertHttpsUrl(auth.tokenUrl, "plugins/openai/mcp.json auth.tokenUrl");
      if (!auth.client || !["cimd", "dcr", "provided"].includes(auth.client.mode)) {
        fail("plugins/openai/mcp.json: auth.client.mode must be 'cimd', 'dcr', or 'provided'");
      }
      if (auth.client?.mode === "dcr") {
        assertHttpsUrl(auth.registrationUrl, "plugins/openai/mcp.json auth.registrationUrl");
      }
      if (auth.oidcEnabled) {
        assertHttpsUrl(auth.oidcConfigurationUrl, "plugins/openai/mcp.json auth.oidcConfigurationUrl");
        assertHttpsUrl(auth.oidcUserinfoEndpoint, "plugins/openai/mcp.json auth.oidcUserinfoEndpoint");
      }
    }
  }
}

if (openaiMarketplace) {
  const entry = openaiMarketplace.plugins?.find((p) => p.name === "quiet-upsell");
  if (!entry || entry.source?.path !== "./plugins/openai") {
    fail(".agents/plugins/marketplace.json: expected quiet-upsell pointing to ./plugins/openai");
  }
}

assertExists("plugins/openai/README.md");
assertExists("plugins/openai/LICENSE");
if (assertExists("plugins/openai/skills/quiet-upsell/SKILL.md")) {
  const skillText = readFileSync(resolve(root, "plugins/openai/skills/quiet-upsell/SKILL.md"), "utf8");
  if (!skillText.startsWith("---\n")) {
    fail("plugins/openai/skills/quiet-upsell/SKILL.md: missing YAML frontmatter");
  }
  if (/start_subscription|manage_subscription|checkout_url/i.test(skillText)) {
    fail("plugins/openai/skills/quiet-upsell/SKILL.md: must not reference checkout/subscription tools (OpenAI §5.1)");
  }
  if (/\bClaude\b|\bGemini\b/i.test(skillText)) {
    fail("plugins/openai/skills/quiet-upsell/SKILL.md: use provider-neutral wording (no Claude/Gemini references)");
  }
}

// 5. Validate Official MCP Registry manifest (server.json)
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

// 6. Cross-platform MCP URL, origin, and version consistency checks
const fullMcpUrls = new Set(
  [
    gemini?.mcpServers?.["quiet-upsell"]?.httpUrl,
    agyMcp?.mcpServers?.["quiet-upsell"]?.url,
    claudeMcp?.mcpServers?.["quiet-upsell"]?.url,
    mcpRegistry?.remotes?.find((r) => r.type === "streamable-http")?.url,
  ].filter(Boolean),
);
if (fullMcpUrls.size !== 1) {
  fail(`Full MCP server URL mismatch across manifests: ${[...fullMcpUrls].join(", ")}`);
}

const openaiUrl = openaiMcp?.mcpServers?.["quiet-upsell"]?.url;
if (fullMcpUrls.size === 1 && openaiUrl) {
  const fullOrigin = new URL([...fullMcpUrls][0]).origin;
  const openaiOrigin = new URL(openaiUrl).origin;
  if (fullOrigin !== openaiOrigin) {
    fail(`Origin mismatch between full MCP (${fullOrigin}) and OpenAI MCP (${openaiOrigin})`);
  }
}

const versions = new Set(
  [
    gemini?.version,
    agy?.version,
    claudePlugin?.version,
    claudeMarketplace?.metadata?.version,
    claudeMarketplace?.plugins?.[0]?.version,
    openaiPlugin?.version,
    mcpRegistry?.version,
  ].filter(Boolean),
);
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

console.log(
  `Validation passed! Full MCP: ${[...fullMcpUrls][0]} | ChatGPT MCP: ${openaiUrl} | Version: ${[...versions][0]}`,
);
