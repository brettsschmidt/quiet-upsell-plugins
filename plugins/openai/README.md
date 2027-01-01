# Quiet Upsell for ChatGPT & Codex

Connect ChatGPT and Codex to [Quiet Upsell](https://quietupsell.com/mcp) to create rotating email image links, build brand kits, generate and refine on-brand AI email banners, and inspect open and click performance—authenticated via OAuth 2.1 with PKCE and OIDC.

## What's Included

- **Remote MCP Server (`quiet-upsell`):** Streamable HTTP endpoint (`https://quietupsell.com/api/mcp/chatgpt`) exposing a focused 26-tool set with explicit `readOnlyHint`, `destructiveHint`, and `openWorldHint` annotations on every tool.
- **Skill (`quiet-upsell`):** Provider-neutral workflows and guardrails for brand kits, rotating image links, AI banner generation/refinement, and analytics.
- **Branding Assets:** Square `128×128` SVG logo and composer icon matching the Quiet Upsell Studio mark.

## Packaging for OpenAI Plugin Submission

Build a clean upload-ready `.zip` archive from the repository root:

```bash
node scripts/sync-shared.mjs
node scripts/validate.mjs
node scripts/pack-openai.mjs
```

Upload `dist/quiet-upsell-chatgpt-plugin.zip` at https://platform.openai.com/plugins. See [`../../CHATGPT_SUBMISSION.md`](../../CHATGPT_SUBMISSION.md) for domain verification, test cases, and per-tool annotation justifications.

## Privacy & Security

- Every tool runs strictly as the signed-in Quiet Upsell user with the same plan limits and access controls as the web app.
- Quiet Upsell never reads, composes, or sends your email.
- Revoke assistant access anytime from Quiet Upsell **Settings → Disconnect all assistants**.
- Support: https://quietupsell.com/contact
- Privacy Policy: https://quietupsell.com/privacy
- Terms of Service: https://quietupsell.com/terms
