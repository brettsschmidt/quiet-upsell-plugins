# Quiet Upsell + Zoho (Zia Agent Studio & Zoho MCP)

Connect **Quiet Upsell**'s hosted remote MCP server (`https://quietupsell.com/api/mcp`) with Zoho using two zero-review AI/MCP workflows—no custom middleware or Zoho Marketplace review required:

- **Option A — Zoho Zia Agent Studio:** Add Quiet Upsell directly as an external MCP server inside Zia Agent Studio so Zia Agents can manage rotating banners, check analytics, and generate email HTML snippets.
- **Option B — Quiet Upsell MCP + Zoho MCP (`mcp.zoho.com`):** Run Quiet Upsell MCP alongside Zoho's official MCP server inside Claude, ChatGPT/Codex, Gemini CLI, or Google Antigravity for cross-app workflows across Zoho CRM, Zoho Desk, Zoho Mail, and Zoho Finance/Commerce/Bookings.

## Quiet Upsell MCP Connection Details

| Field | Value |
| :--- | :--- |
| **Remote MCP URL (Full — Zia Agent Studio, Claude, Gemini CLI, Antigravity)** | `https://quietupsell.com/api/mcp` |
| **Remote MCP URL (ChatGPT & Codex)** | `https://quietupsell.com/api/mcp/chatgpt` |
| **Transport** | Streamable HTTP (`http` / `streamable-http`) |
| **Authentication** | OAuth 2.1 with PKCE + OIDC (sign in with your Quiet Upsell account; no static API key) |
| **Setup & Help Docs** | `https://quietupsell.com/mcp` |

---

## Option A — Connect Quiet Upsell MCP inside Zoho Zia Agent Studio

Zoho Zia Agent Studio supports connecting external third-party MCP servers by URL (subject to your Zoho organization's regional data center and feature rollout availability).

### Step-by-Step Setup

1. Sign in to **Zoho Zia Agent Studio** in your Zoho organization's regional data center.
2. Open **Tools → MCP Servers** and choose to add a new remote/external MCP server.
3. Configure the Quiet Upsell MCP server:
   - **Name:** `Quiet Upsell` (or `quiet-upsell`)
   - **Server URL:** `https://quietupsell.com/api/mcp`
   - **Transport:** Streamable HTTP
   - **Authentication:** OAuth 2.1 + PKCE
4. Complete the Quiet Upsell OAuth sign-in flow when prompted to authorize your Quiet Upsell workspace.
5. Confirm the Quiet Upsell tools discover cleanly (for example: `list_image_links`, `get_image_link`, `create_image_link`, `update_image_link`, `set_click_destination`, `generate_images`, `get_stats_overview`, `get_top_image_links`, and `get_top_images`).
6. Attach the **Quiet Upsell** MCP server to your Zia Agent (alongside any native Zoho CRM, Zoho Desk, or Zoho Mail tools you want the agent to use).
7. Copy the key rules from [Safety & Zoho-Specific Guardrails](#safety--zoho-specific-guardrails) into your Zia Agent's system instructions so the agent never fetches rotating `image_url` values and always asks before destructive actions.

### Example Zia Agent Prompts

- **Create and rotate promotional banners:**
  > *"Create a sequential rotating image link in Quiet Upsell named 'Q2 Customer Offer', add our two newest library images, set the click destination to `https://example.com/offer`, and return the ready-to-paste `email_html` snippet."*
- **Generate on-brand AI banners before publishing:**
  > *"Check my Quiet Upsell brand kit and remaining monthly AI credits, generate 2 email banner candidates for our spring webinar, and show me their direct library URLs before adding either to a live link."*
- **Check top-performing offers and reorder a rotation:**
  > *"Review my Quiet Upsell stats overview and top-performing banners, then tell me which banner is getting the most clicks and move it to the first slot in my 'Sales Signature' link."*
- **Get email HTML snippets for Zoho CRM, Desk, or Mail:**
  > *"Fetch the `email_html` snippet and direct image previews for my 'Support Signature' link so I can paste it into Zoho Mail, a Zoho CRM email template, or my Zoho Desk agent signature."*

---

## Option B — Pair Quiet Upsell MCP + Zoho MCP (`mcp.zoho.com`) in Your AI Assistant

Zoho's official MCP service ([`https://mcp.zoho.com`](https://mcp.zoho.com)) exposes Zoho apps—such as **Zoho CRM**, **Zoho Desk**, **Zoho Books**, **Zoho Billing**, and **Zoho Mail**—as OAuth-authenticated remote MCP servers. Running Quiet Upsell MCP and Zoho MCP side by side lets your AI assistant coordinate live email banners and Zoho workflows in one conversation.

### Setup Steps

1. **Install Quiet Upsell MCP** in your preferred AI assistant using the platform instructions in [`README.md`](README.md):
   - **Claude (Web & Desktop):** Add `https://quietupsell.com/api/mcp` under **Customize → Connectors → Add custom connector** (or install from the Claude Directory).
   - **Claude Code:** Install `quiet-upsell@quiet-upsell-plugins` and run `/mcp` to sign in.
   - **ChatGPT & Codex:** Install the Quiet Upsell plugin (`https://quietupsell.com/api/mcp/chatgpt`) from the ChatGPT & Codex Directory or repo marketplace.
   - **Gemini CLI:** Run `gemini extensions install https://github.com/brettsschmidt/quiet-upsell-plugins`.
   - **Google Antigravity:** Install `./plugins/antigravity` via `agy plugin install`.
2. **Create your Zoho MCP server URL** at [`https://mcp.zoho.com`](https://mcp.zoho.com):
   - Sign in to your Zoho account in your organization's regional data center.
   - Select the Zoho apps and least-privilege actions you want your assistant to access (for example, Zoho CRM read/templates, Zoho Desk signatures/templates, or Zoho Books).
   - Copy the generated Zoho MCP remote server URL.
3. **Add your Zoho MCP server alongside Quiet Upsell MCP** in the same assistant:
   - **Claude (Web & Desktop):** Add your Zoho MCP server URL as a second custom connector under **Customize → Connectors → Add custom connector** and complete Zoho OAuth sign-in.
   - **Claude Code:** Register your Zoho MCP endpoint alongside the Quiet Upsell plugin:
     ```bash
     claude mcp add --transport http zoho <your-zoho-mcp-url>
     ```
     Then run `/mcp` to authenticate both servers.
   - **ChatGPT & Codex:** Add your Zoho MCP remote connector in the same workspace alongside the Quiet Upsell plugin and authorize both connections.
   - **Gemini CLI / Google Antigravity:** Add a `zoho` HTTP MCP entry alongside `quiet-upsell` in your MCP client configuration and complete OAuth sign-in for both servers.

### Practical Cross-App Workflows

1. **Generate an on-brand banner and insert it into a Zoho CRM email template**
   - *Prompt:* *"Check my Quiet Upsell brand kit, generate 2 banner options for our quarterly customer check-in, and show me their direct library URLs. Once I pick one, attach it to my 'CRM Follow-Up' rotating link and prepare the updated HTML for our Zoho CRM email template (keeping our `${Contacts.First_Name}` merge tags intact)."*
   - *How it works:* Quiet Upsell MCP handles brand-aligned banner generation and returns the clickable `email_html` snippet; Zoho MCP reads/updates the target Zoho CRM email template (or drafts the HTML for you to paste under **Setup → Customization → Templates → Email**) after your explicit confirmation.
2. **Keep Zoho Desk agent signatures or solved-ticket replies fresh**
   - *Prompt:* *"List my Quiet Upsell links, pull the `email_html` for 'Support Banner Rotation', preview the individual images using their direct URLs, and draft an updated Zoho Desk agent signature for my support team before applying any changes."*
   - *How it works:* Every support reply carries a single live Quiet Upsell URL—once the signature is in place, you can swap or reorder promotions in Quiet Upsell without editing Zoho Desk signatures again.
3. **Add a rotating upsell banner to Zoho Books / Invoice / Billing email notifications**
   - *Prompt:* *"Create a Quiet Upsell link called 'Invoice Receipt Promo' with my top two library banners and give me the HTML snippet formatted for Zoho Books payment receipt and invoice email notification templates."*
   - *How it works:* Paste the HTML snippet into Zoho Books, Zoho Invoice, Zoho Billing, Zoho Commerce, or Zoho Bookings **email notification bodies** so high-open transactional emails automatically rotate offers.
4. **Cross-reference Quiet Upsell click performance with Zoho CRM deals**
   - *Prompt:* *"Pull my Quiet Upsell stats overview, top-performing banners, and recent click alerts, then check Zoho CRM for open deals or recently closed-won opportunities linked to those campaigns so we can see which offer is driving pipeline."*
   - *How it works:* Combines read-only analytics from Quiet Upsell (`get_stats_overview`, `get_top_image_links`, `get_top_images`, `list_click_alerts`) with Zoho CRM pipeline queries via Zoho MCP.

---

## Safety & Zoho-Specific Guardrails

Follow these rules in both Zia Agent Studio instructions and multi-MCP assistant sessions:

- **Never fetch or preview a rotating `image_url`:** Every request to a link's rotating `image_url` counts as an email open and advances the rotation. Always preview banners using each image's direct `images[].url` from `get_image_link`, `list_library_images`, or `generate_images`.
- **Preview AI banners and brand kit drafts before publishing:** `generate_images` and `refine_image` save candidates to your library and deduct monthly AI image credits (`get_account` shows remaining allowance). Let the user review candidate URLs before calling `add_library_image_to_link`, and confirm extracted `scan_website_brand_kit` fields before calling `save_brand_kit`.
- **Confirm before destructive Quiet Upsell or live Zoho write operations:**
  - *Quiet Upsell:* Always ask for explicit user confirmation before calling `delete_image_link` (already-sent emails will fall back to an invisible pixel—suggest pausing with `update_image_link` `active: false` as a reversible alternative), `delete_library_image`, `remove_image`, or `disconnect_assistants`.
  - *Zoho:* Always ask for explicit confirmation before overwriting live Zoho CRM email templates, modifying Zoho Desk agent signatures, updating Zoho Books notification templates, sending emails, or deleting CRM/Desk/Books records.
- **Do not use rotating links in Zoho Campaigns or Zoho Marketing Automation:** Zoho Campaigns and Zoho Marketing Automation automatically download and re-host external `<img src>` URLs onto Zoho's CDN (`campaign-image.com`) when importing or sending campaigns. Re-hosting freezes the banner to a single static image and prevents rotation and per-open counting. Target **Zoho Mail**, **Zoho CRM**, **Zoho Desk**, and **Zoho Books / Invoice / Billing / Commerce / Bookings** instead.
- **Email notification bodies only — not PDFs:** In Zoho Books, Zoho Invoice, Zoho Billing, Zoho Commerce, and Zoho Bookings, embed Quiet Upsell rotating banners only inside **email notification bodies**. Do **not** embed rotating URLs inside PDF invoice or estimate templates, as PDF generation freezes or blocks live remote images.
- **Match your Zoho regional data center (DC):** Zoho separates organizations across regional data centers (`.com`, `.eu`, `.in`, `.com.au`, `.jp`, `.ca`, `.sa`, `.com.cn`). Always configure Zia Agent Studio and `mcp.zoho.com` from your organization's home region; Quiet Upsell's hosted MCP endpoint (`https://quietupsell.com/api/mcp`) works globally.
- **No automated payments or unapproved email sending:** Quiet Upsell MCP tools never send email directly and never submit payment on a user's behalf (`start_subscription` and `manage_subscription` only return hosted Stripe links for the user to open).
