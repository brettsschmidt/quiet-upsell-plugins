# Quiet Upsell for Google Antigravity

Connect Google Antigravity to [Quiet Upsell](https://quietupsell.com/mcp) to manage rotating email image links, build brand kits, generate and refine on-brand AI banners, inspect open and click analytics, and check plan usage—all through OAuth 2.1 with PKCE (no API keys required).

## What's Included

- **Remote MCP Server (`quiet-upsell`):** Connects to `https://quietupsell.com/api/mcp` over Streamable HTTP with OAuth 2.1 + PKCE.
- **Skill (`quiet-upsell`):** Guides multi-step workflows for brand kits, rotating email links, AI banner generation, analytics, alerts, and subscription links.
- **Rules (`rules/AGENTS.md`):** Guardrails that prevent accidentally incrementing open counts, require confirmation before permanent deletes or device disconnects, and ensure generated images and brand kit drafts are previewed before publishing.

## Install Locally

```bash
agy plugin validate --strict ./plugins/antigravity
agy plugin install ./plugins/antigravity
```

## Privacy & Security

- Each MCP call runs strictly as the signed-in Quiet Upsell user with the same plan limits and access controls as the web app.
- Quiet Upsell never reads, writes, or sends your email.
- You can revoke access anytime from Quiet Upsell **Settings → Disconnect all assistants**.
- Support: https://quietupsell.com/contact
- Privacy Policy: https://quietupsell.com/privacy
- Terms of Service: https://quietupsell.com/terms
