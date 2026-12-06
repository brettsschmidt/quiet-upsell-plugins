# Quiet Upsell Plugins

Official AI assistant plugins and extensions for [Quiet Upsell](https://quietupsell.com/mcp)—connecting **Google Antigravity**, **Gemini CLI**, and **Claude / Claude Code** to the Quiet Upsell remote MCP server (`https://quietupsell.com/api/mcp`) with OAuth 2.1 + PKCE.

## Repository Layout

Shared skills and rules are authored once at the repository root and synced into clean, standalone per-platform bundles so every ecosystem's strict validator passes without foreign-file conflicts:

```text
.
├── gemini-extension.json          # Gemini CLI extension manifest (root required for gallery crawler)
├── server.json                    # Official MCP Registry manifest (registry.modelcontextprotocol.io)
├── CATALOGS.md                    # Copy-paste submission kit for all marketplaces & community catalogs
├── GEMINI.md                      # Shared Quiet Upsell rules (Gemini CLI context file)
├── skills/quiet-upsell/SKILL.md   # Canonical Agent Skill (synced into all bundles)
├── .claude-plugin/
│   └── marketplace.json           # Self-hosted Claude Code marketplace index
├── plugins/
│   ├── antigravity/               # Google Antigravity plugin bundle (plugin.json, mcp_config.json, logo, rules, skill)
│   └── claude/                    # Claude Directory & Claude Code plugin bundle (.claude-plugin/plugin.json, .mcp.json, skill)
└── scripts/
    ├── sync-shared.mjs            # Syncs shared SKILL.md, rules, and LICENSE across bundles
    └── validate.mjs               # Validates all manifests, URLs, assets, and shared-file sync
```

## Install

### Gemini CLI
```bash
gemini extensions install https://github.com/brettsschmidt/quiet-upsell-plugins
```

### Claude Code
```bash
/plugin marketplace add brettsschmidt/quiet-upsell-plugins
/plugin install quiet-upsell@quiet-upsell-plugins
```
Then run `/mcp` to complete OAuth sign-in.

### Claude (Web & Desktop)
Add `https://quietupsell.com/api/mcp` under **Customize → Connectors → Add custom connector** (or install from the official Claude Directory once published).

### Google Antigravity
```bash
git clone https://github.com/brettsschmidt/quiet-upsell-plugins.git
agy plugin validate --strict ./quiet-upsell-plugins/plugins/antigravity
agy plugin install ./quiet-upsell-plugins/plugins/antigravity
```

## Marketplace Submission Checklist

See [CATALOGS.md](CATALOGS.md) for ready-to-paste descriptions, configs, and PR snippets for every directory:

- **Gemini CLI Extensions Gallery:** GitHub topic `gemini-cli-extension` is enabled. Once merged to `main`, root `gemini-extension.json` is auto-indexed daily at https://geminicli.com/extensions/browse/.
- **Official MCP Registry (feeds GitHub MCP Registry, VS Code, Glama, PulseMCP, `mcp.directory`):** Automated via [`.github/workflows/publish-mcp.yml`](.github/workflows/publish-mcp.yml) (trigger via **Actions → Run workflow** or push tag `v1.0.0`), or run `mcp-publisher publish` manually.
- **Claude Official Directory:** Submit at https://claude.ai/directory/manage as a **Remote MCP Connector** (`https://quietupsell.com/api/mcp`) and/or **Plugin Bundle** (`plugins/claude`).
- **ChatGPT Apps / Plugins Directory:** Submit at https://platform.openai.com/plugins with verified org identity, `https://quietupsell.com/api/mcp` (OAuth 2.1), privacy/terms URLs, and a reviewer test account.
- **Google Antigravity Marketplace:** Run `agy plugin validate --strict ./plugins/antigravity` and submit `plugins/antigravity` via https://antigravity.google/docs/plugins.
- **Community Catalogs:** Submit to Smithery (`https://smithery.ai`), `mcp.so`, `cursor.directory`, and `awesome-mcp-servers` using the snippets in [CATALOGS.md](CATALOGS.md).

## Maintaining & Validating

Edit canonical files at the repository root (`skills/quiet-upsell/SKILL.md`, `GEMINI.md`, `LICENSE`), then sync and validate:

```bash
node scripts/sync-shared.mjs
node scripts/validate.mjs
claude plugin validate --strict .
claude plugin validate --strict ./plugins/claude
gemini extensions validate .
```

## License

[MIT](LICENSE)
