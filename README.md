# Quiet Upsell Plugins

Official AI assistant plugins and extensions for [Quiet Upsell](https://quietupsell.com/mcp)—connecting **ChatGPT & Codex**, **Google Antigravity**, **Gemini CLI**, and **Claude / Claude Code** to the Quiet Upsell remote MCP server (`https://quietupsell.com/api/mcp` and `https://quietupsell.com/api/mcp/chatgpt`) with OAuth 2.1 + PKCE and OIDC.

## Repository Layout

Shared skills, rules, and branding assets are authored once at the repository root and synced into clean, standalone per-platform bundles so every ecosystem's strict validator passes without foreign-file conflicts:

```text
.
├── assets/logo.svg                # Canonical Studio icon (128x128 SVG, synced into bundles)
├── gemini-extension.json          # Gemini CLI extension manifest (root required for gallery crawler)
├── server.json                    # Official MCP Registry manifest (registry.modelcontextprotocol.io)
├── CATALOGS.md                    # Submission kit for all marketplaces & community catalogs
├── CHATGPT_SUBMISSION.md          # Complete OpenAI portal checklist, test cases & annotation table
├── GEMINI.md                      # Shared Quiet Upsell rules (Gemini CLI context file)
├── ZOHO_MCP.md                    # Zoho Zia Agent Studio & Zoho MCP pairing guide
├── skills/quiet-upsell/SKILL.md   # Canonical Agent Skill (synced into Antigravity & Claude)
├── .agents/plugins/
│   └── marketplace.json           # Codex / ChatGPT Desktop repo marketplace index
├── .claude-plugin/
│   └── marketplace.json           # Self-hosted Claude Code marketplace index
├── plugins/
│   ├── openai/                    # ChatGPT & Codex Agent Plugins 1.1.0 bundle (plugin.json, mcp.json, skill, assets)
│   ├── antigravity/               # Google Antigravity plugin bundle (plugin.json, mcp_config.json, logo, rules, skill)
│   └── claude/                    # Claude Directory & Claude Code plugin bundle (.claude-plugin/plugin.json, .mcp.json, skill)
└── scripts/
    ├── sync-shared.mjs            # Syncs shared SKILL.md, rules, logo, and LICENSE across bundles
    ├── validate.mjs               # Validates all manifests, URLs, OpenAI rules, assets, and shared-file sync
    └── pack-openai.mjs            # Builds upload-ready dist/quiet-upsell-chatgpt-plugin.zip
```

## Install

### ChatGPT & Codex
- **Public Directory:** Install **Quiet Upsell** from the ChatGPT & Codex Plugins Directory (once published via `plugins/openai`).
- **Codex CLI / ChatGPT Desktop (Repo Marketplace):**
  ```bash
  codex plugin marketplace add brettsschmidt/quiet-upsell-plugins
  ```
- **Build OpenAI submission ZIP:**
  ```bash
  node scripts/sync-shared.mjs && node scripts/validate.mjs && node scripts/pack-openai.mjs
  ```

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

### Zoho (Zia Agent Studio & Zoho MCP)
- **Zoho Zia Agent Studio:** Add Quiet Upsell's hosted remote MCP server (`https://quietupsell.com/api/mcp`, OAuth 2.1 + PKCE) under **Zia Agent Studio → Tools → MCP Servers** (subject to regional DC availability).
- **Zoho MCP (`mcp.zoho.com`) Pairing:** Connect Quiet Upsell MCP alongside Zoho's official MCP server (`https://mcp.zoho.com`) in Claude, ChatGPT/Codex, Gemini CLI, or Google Antigravity to manage rotating banners across Zoho Mail, Zoho CRM, Zoho Desk, and Zoho Books/Invoice/Billing/Commerce/Bookings email notifications.
- See [ZOHO_MCP.md](ZOHO_MCP.md) for step-by-step setup, example prompts, cross-app workflows, and Zoho-specific guardrails (including Zoho Campaigns re-hosting and email-body-only PDF caveats).

## Marketplace Submission Checklist

See [CATALOGS.md](CATALOGS.md) and [CHATGPT_SUBMISSION.md](CHATGPT_SUBMISSION.md) for ready-to-paste metadata, test cases, annotation justifications, and portal steps:

- **ChatGPT & Codex Plugin Directory:** Build `dist/quiet-upsell-chatgpt-plugin.zip` (`node scripts/pack-openai.mjs`) and submit at https://platform.openai.com/plugins using [`CHATGPT_SUBMISSION.md`](CHATGPT_SUBMISSION.md).
- **Gemini CLI Extensions Gallery:** GitHub topic `gemini-cli-extension` is enabled. Once merged to `main`, root `gemini-extension.json` is auto-indexed daily at https://geminicli.com/extensions/browse/.
- **Official MCP Registry (feeds GitHub MCP Registry, VS Code, Glama, PulseMCP, `mcp.directory`):** Automated via [`.github/workflows/publish-mcp.yml`](.github/workflows/publish-mcp.yml) (trigger via **Actions → Run workflow** or push tag `v1.1.0`), or run `mcp-publisher publish` manually.
- **Claude Official Directory:** Submit at https://claude.ai/directory/manage as a **Remote MCP Connector** (`https://quietupsell.com/api/mcp`) and/or **Plugin Bundle** (`plugins/claude`).
- **Google Antigravity Marketplace:** Run `agy plugin validate --strict ./plugins/antigravity` and submit `plugins/antigravity` via https://antigravity.google/docs/plugins.
- **Community Catalogs:** Submit to Smithery (`https://smithery.ai`), `mcp.so`, `cursor.directory`, and `awesome-mcp-servers` using the snippets in [CATALOGS.md](CATALOGS.md).

## Maintaining & Validating

Edit canonical files at the repository root (`skills/quiet-upsell/SKILL.md`, `GEMINI.md`, `assets/logo.svg`, `LICENSE`), then sync, validate, and test packaging:

```bash
node scripts/sync-shared.mjs
node scripts/validate.mjs
node scripts/pack-openai.mjs
```

## License

[MIT](LICENSE)
