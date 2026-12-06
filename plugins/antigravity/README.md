# Quiet Upsell for Google Antigravity

Connect Google Antigravity to [Quiet Upsell](https://quiet-upsell.brettsschmidt.workers.dev/mcp) to manage rotating email image links, generate and refine on-brand AI banners, inspect open analytics, and check plan usage—all through OAuth 2.1 with PKCE (no API keys required).

## What's Included

- **Remote MCP Server (`quiet-upsell`):** Connects to `https://quiet-upsell.brettsschmidt.workers.dev/api/mcp` over Streamable HTTP with OAuth 2.1 + PKCE.
- **Skill (`quiet-upsell`):** Guides multi-step workflows for rotating email links, AI banner generation, open analytics, and subscription links.
- **Rules (`rules/AGENTS.md`):** Guardrails that prevent accidentally incrementing open counts, require confirmation before permanent deletes, and ensure generated images are previewed before publishing.

## Install Locally

```bash
agy plugin validate --strict ./plugins/antigravity
agy plugin install ./plugins/antigravity
```

## Privacy & Security

- Each MCP call runs strictly as the signed-in Quiet Upsell user with the same plan limits and access controls as the web app.
- Quiet Upsell never reads, writes, or sends your email.
- You can revoke access anytime from Quiet Upsell **Settings → Disconnect all assistants**.
- Privacy Policy: https://quiet-upsell.brettsschmidt.workers.dev/privacy
- Terms of Service: https://quiet-upsell.brettsschmidt.workers.dev/terms
