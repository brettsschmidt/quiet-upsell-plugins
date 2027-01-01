# Quiet Upsell for Claude

Connect Claude and Claude Code to [Quiet Upsell](https://quietupsell.com/mcp) to create and manage rotating email image links, build brand kits, generate and refine on-brand AI email banners, check open and click analytics, and manage your plan limits.

## What's Included

- **Remote MCP Server (`quiet-upsell`):** Streamable HTTP endpoint (`https://quietupsell.com/api/mcp`) secured with OAuth 2.1 + PKCE. No API key is needed—sign in via your browser on first use.
- **Skill (`quiet-upsell`):** Best-practice workflows and guardrails for brand kits, rotating email banners, AI image generation, performance analytics, and billing handoffs.

## Usage

Install in one step on Claude Code:

```bash
/plugin install quiet-upsell --marketplace brettsschmidt/quiet-upsell-plugins
```

Once installed, sign in when prompted (or run `/mcp` in Claude Code) and ask Claude things like:

- *"Create a sequential rotating image link called Winter Promo and generate 3 banner options for it."*
- *"Show open counts and top-performing images across all my Quiet Upsell links."*
- *"Scan my website to build a brand kit and check my remaining monthly AI image credits."*

## Data & Privacy

- Every tool executes strictly under your authenticated Quiet Upsell account with the same row-level security and plan limits as the web app.
- Quiet Upsell never reads, composes, or sends your email; it only provides image URLs and `<img>` HTML snippets.
- Billing tools (`start_subscription`, `manage_subscription`) only return hosted Stripe links—Claude cannot charge your card.
- Revoke assistant access at any time from Quiet Upsell **Settings → Disconnect all assistants**.
- Support: https://quietupsell.com/contact
- Privacy Policy: https://quietupsell.com/privacy
- Terms of Service: https://quietupsell.com/terms
