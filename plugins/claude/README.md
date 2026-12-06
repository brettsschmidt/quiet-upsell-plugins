# Quiet Upsell for Claude

Connect Claude and Claude Code to [Quiet Upsell](https://quiet-upsell.brettsschmidt.workers.dev/mcp) to create and manage rotating email image links, generate and refine on-brand AI email banners, check open analytics, and manage your plan limits.

## What's Included

- **Remote MCP Server (`quiet-upsell`):** Streamable HTTP endpoint (`https://quiet-upsell.brettsschmidt.workers.dev/api/mcp`) secured with OAuth 2.1 + PKCE. No API key is needed—sign in via your browser on first use.
- **Skill (`quiet-upsell`):** Best-practice workflows and guardrails for creating rotating email banners, generating AI images, auditing link opens, and handling billing handoffs.

## Usage

Once installed, sign in when prompted (or run `/mcp` in Claude Code) and ask Claude things like:

- *"Create a sequential rotating image link called Winter Promo and generate 3 banner options for it."*
- *"Show open counts and per-image serve counts for all my Quiet Upsell links."*
- *"Check my Quiet Upsell plan and remaining monthly AI image generations."*

## Data & Privacy

- Every tool executes strictly under your authenticated Quiet Upsell account with the same row-level security and plan limits as the web app.
- Quiet Upsell never reads, composes, or sends your email; it only provides image URLs and `<img>` HTML snippets.
- Billing tools (`start_subscription`, `manage_subscription`) only return hosted Stripe links—Claude cannot charge your card.
- Revoke assistant access at any time from Quiet Upsell **Settings → Disconnect all assistants**.
- Privacy Policy: https://quiet-upsell.brettsschmidt.workers.dev/privacy
- Terms of Service: https://quiet-upsell.brettsschmidt.workers.dev/terms
