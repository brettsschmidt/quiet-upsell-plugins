# Marketplace & Directory Submission Kit

Ready-to-use metadata and submission instructions for listing **Quiet Upsell** across official AI marketplaces and community MCP catalogs.

## Canonical Metadata

| Field | Value |
| :--- | :--- |
| **Name** | Quiet Upsell |
| **Short Description (<= 100 chars)** | Manage rotating email image links, AI-generated banners, and open analytics with Quiet Upsell. |
| **Remote MCP Endpoint (Streamable HTTP)** | `https://quietupsell.com/api/mcp` |
| **Authentication** | OAuth 2.1 with PKCE (RFC 9728 Protected Resource Metadata + Dynamic Client Registration) |
| **Homepage / Setup Docs** | `https://quietupsell.com/mcp` |
| **Privacy Policy** | `https://quietupsell.com/privacy` |
| **Terms of Service** | `https://quietupsell.com/terms` |
| **Icon (SVG)** | `https://quietupsell.com/icon.svg` |
| **Plugins Repo** | `https://github.com/brettsschmidt/quiet-upsell-plugins` |
| **Tool Annotations** | All 17 tools in `quiet-upsell` declare `readOnlyHint`, `destructiveHint`, and `openWorldHint` |

---

## 1. Official MCP Registry (`registry.modelcontextprotocol.io`)
Publishing here automatically feeds downstream catalogs including **GitHub MCP Registry**, **VS Code / Copilot**, **Glama**, **PulseMCP**, and **mcp.directory**.

- **Automated via GitHub Actions (recommended):** Merge to `main` and trigger **Actions → Publish to Official MCP Registry** (or push a `v*` tag such as `v1.0.0`). Uses `github-oidc` with zero stored secrets.
- **Manual CLI:**
  ```bash
  # Authenticate via GitHub (for io.github.brettsschmidt/quiet-upsell)
  mcp-publisher login github
  mcp-publisher publish
  ```
  *(If you prefer the `com.quietupsell/quiet-upsell` namespace instead of `io.github.brettsschmidt/quiet-upsell`, update `name` in `server.json` and authenticate with DNS/HTTP domain verification via `mcp-publisher login dns` or `http`.)*

---

## 2. Claude Official Directory (Web, Desktop, Mobile, Cowork, Claude Code)
- **Portal:** https://claude.ai/directory/manage
- **Submit both tracks:**
  1. **Remote MCP Connector:** `https://quietupsell.com/api/mcp` (OAuth 2.1, all 17 tools already annotated with `readOnlyHint` / `destructiveHint`).
  2. **Plugin Bundle:** Connect `brettsschmidt/quiet-upsell-plugins` and select subfolder `plugins/claude`.

---

## 3. ChatGPT Apps / Plugins Directory
- **Portal:** https://platform.openai.com/plugins
- **Requirements:** Verified OpenAI organization identity, public HTTPS MCP URL (`https://quietupsell.com/api/mcp`), OAuth 2.1 settings, Privacy Policy (`https://quietupsell.com/privacy`), Terms (`https://quietupsell.com/terms`), support contact, and a non-MFA reviewer test account with sample data.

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
- [Quiet Upsell](https://quietupsell.com/mcp) ([plugins](https://github.com/brettsschmidt/quiet-upsell-plugins)) - Remote MCP server (OAuth 2.1) for managing rotating email image links, generating/refining AI email banners, and checking open analytics.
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
