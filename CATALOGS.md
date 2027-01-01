# Marketplace & Directory Submission Kit

Ready-to-use metadata and submission instructions for listing **Quiet Upsell** across official AI marketplaces and community MCP catalogs.

## Canonical Metadata

| Field | Value |
| :--- | :--- |
| **Name** | Quiet Upsell |
| **Short Description (<= 30 chars, OpenAI)** | `Rotating email image banners` |
| **Short Description (<= 100 chars, MCP Registry)** | `Manage rotating email image links, brand kits, AI banners, and open analytics with Quiet Upsell.` |
| **Remote MCP Endpoint (Full)** | `https://quietupsell.com/api/mcp` |
| **Remote MCP Endpoint (ChatGPT & Codex)** | `https://quietupsell.com/api/mcp/chatgpt` (curated 26-tool set, OpenAI §5.1 compliant) |
| **Authentication** | OAuth 2.1 with PKCE + OIDC (`/.well-known/openid-configuration`, `/oauth/userinfo`, CIMD & DCR) |
| **Homepage / Setup Docs** | `https://quietupsell.com/mcp` |
| **Support** | `https://quietupsell.com/contact` |
| **Privacy Policy** | `https://quietupsell.com/privacy` |
| **Terms of Service** | `https://quietupsell.com/terms` |
| **Icon (SVG)** | `https://quietupsell.com/icon.svg` |
| **Plugins Repo** | `https://github.com/brettsschmidt/quiet-upsell-plugins` |
| **Tool Annotations** | Every MCP tool explicitly sets boolean `readOnlyHint`, `destructiveHint`, and `openWorldHint` |

---

## 1. ChatGPT & Codex Plugin Directory (OpenAI)
- **Portal:** https://platform.openai.com/plugins
- **Bundle path:** `plugins/openai` (portable Agent Plugins 1.1.0 `plugin.json` + `mcp.json` + `skills/` + `assets/`)
- **Repo marketplace (Codex / ChatGPT Desktop):** `.agents/plugins/marketplace.json`
- **Build upload-ready `.zip`:**
  ```bash
  node scripts/sync-shared.mjs
  node scripts/validate.mjs
  node scripts/pack-openai.mjs
  # Upload dist/quiet-upsell-chatgpt-plugin.zip
  ```
- **Full step-by-step guide, 5 positive / 3 negative test cases, and 26-tool annotation justification table:** See [`CHATGPT_SUBMISSION.md`](CHATGPT_SUBMISSION.md).

---

## 2. Official MCP Registry (`registry.modelcontextprotocol.io`)
Publishing here automatically feeds downstream catalogs including **GitHub MCP Registry**, **VS Code / Copilot**, **Glama**, **PulseMCP**, and **mcp.directory**.

- **Automated via GitHub Actions (recommended):** Merge to `main` and trigger **Actions → Publish to Official MCP Registry** (or push a `v*` tag such as `v1.1.0`). Uses `github-oidc` with zero stored secrets.
- **Manual CLI:**
  ```bash
  # Authenticate via GitHub (for io.github.brettsschmidt/quiet-upsell)
  mcp-publisher login github
  mcp-publisher publish
  ```
  *(If you prefer the `com.quietupsell/quiet-upsell` namespace instead of `io.github.brettsschmidt/quiet-upsell`, update `name` in `server.json` and authenticate with DNS/HTTP domain verification via `mcp-publisher login dns` or `http`.)*

---

## 3. Claude Official Directory (Web, Desktop, Mobile, Cowork, Claude Code)
- **Portal:** https://claude.ai/directory/manage
- **Submit both tracks:**
  1. **Remote MCP Connector:** `https://quietupsell.com/api/mcp` (OAuth 2.1 + PKCE, all tools annotated with explicit `readOnlyHint` / `destructiveHint` / `openWorldHint`).
  2. **Plugin Bundle:** Connect `brettsschmidt/quiet-upsell-plugins` and select subfolder `plugins/claude`.

---

## 4. Google Antigravity Marketplace
- **Docs & Partner Intake:** https://antigravity.google/docs/plugins
- **Bundle path:** `plugins/antigravity`
- **Local check before submitting:**
  ```bash
  agy plugin validate --strict ./plugins/antigravity
  ```

---

## 5. Gemini CLI Extensions Gallery
- **Gallery:** https://geminicli.com/extensions/browse/
- **Setup:** Root `gemini-extension.json` + GitHub topic `gemini-cli-extension` (already added to `brettsschmidt/quiet-upsell-plugins`). Indexed automatically on daily crawls once merged to `main`.

---

## 6. Community MCP Catalogs

### `awesome-mcp-servers` (GitHub PR)
Submit a PR adding the entry below under the **Marketing** or **Communication / Productivity** section of `punkpeye/awesome-mcp-servers` (and `modelcontextprotocol/servers` community list where applicable):

```markdown
- [Quiet Upsell](https://quietupsell.com/mcp) ([plugins](https://github.com/brettsschmidt/quiet-upsell-plugins)) - Remote MCP server (OAuth 2.1) for managing rotating email image links, brand kits, AI email banners, and open/click analytics.
```

### `mcp.so`
- Submit at https://mcp.so using:
  - **Repository:** `https://github.com/brettsschmidt/quiet-upsell-plugins`
  - **Remote Endpoint:** `https://quietupsell.com/api/mcp`
  - **Config snippet:**
    ```json
    {
      "mcpServers": {
        "quiet-upsell": {
          "type": "http",
          "url": "https://quietupsell.com/api/mcp"
        }
      }
    }
    ```

### `cursor.directory`
- Sign in with GitHub at https://cursor.directory → **Submit** with `https://quietupsell.com/api/mcp` and `https://github.com/brettsschmidt/quiet-upsell-plugins`.

### `smithery.ai`
- Note: Smithery retired its legacy proxy/`smithery.yaml` hosting in Oct 2026 and now runs as a direct-URL public registry. Submit `https://quietupsell.com/api/mcp` / `brettsschmidt/quiet-upsell-plugins` via https://smithery.ai (or rely on Official MCP Registry ingestion).

### Downstream Auto-Indexed Catalogs
Once published to `registry.modelcontextprotocol.io`, verify listings appear on:
- **Glama:** https://glama.ai/mcp/servers
- **PulseMCP:** https://www.pulsemcp.com/servers
- **mcp.directory:** https://mcp.directory
- **GitHub MCP Registry / VS Code:** https://github.com/mcp
