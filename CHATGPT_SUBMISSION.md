# ChatGPT & Codex Plugin Directory Submission Kit

Everything needed to submit **Quiet Upsell** to the universal **ChatGPT & Codex Plugin Directory** at https://platform.openai.com/plugins.

---

## 1. Prerequisites Before Uploading

1. **Deploy `quiet-upsell` changes to production (`quietupsell.com`):**
   - `https://quietupsell.com/api/mcp/chatgpt` (curated 26-tool MCP endpoint, billing/admin-free per OpenAI §5.1)
   - `https://quietupsell.com/.well-known/oauth-protected-resource/api/mcp/chatgpt`
   - `https://quietupsell.com/.well-known/openid-configuration` and `https://quietupsell.com/oauth/userinfo`
   - `https://quietupsell.com/.well-known/openai-apps-challenge` (reads `OPENAI_APPS_CHALLENGE_TOKEN`)
   - Explicit boolean `readOnlyHint`, `destructiveHint`, and `openWorldHint` on every tool
2. **OpenAI Platform Organization Verification:**
   - Complete Individual or Business verification in OpenAI Platform Organization Settings.
   - Use a project with **Global data residency** (EU data residency projects cannot currently submit remote MCP plugins).
3. **Prepare a Reviewer Demo Account:**
   - Create a dedicated Quiet Upsell test account (email + password, **no MFA / email-code / magic-link blocker**).
   - Pre-populate it with:
     - 1 confirmed Brand Kit
     - 2 rotating image links (e.g., `"Weekly Newsletter Banner"` with 2–3 images and `"Spring Launch Promo"` with 2 images + open/click stats)
     - 2–3 library images
     - Enough monthly AI image credits to run `generate_images` and `refine_image` during review.

---

## 2. Build & Upload the Plugin ZIP

```bash
node scripts/sync-shared.mjs
node scripts/validate.mjs
node scripts/pack-openai.mjs
```

1. Open https://platform.openai.com/plugins → **Upload new or existing plugin**.
2. Select your verified Developer Identity and upload `dist/quiet-upsell-chatgpt-plugin.zip`.
3. Open **MCPs → quiet-upsell → Connect**:
   - Confirm MCP URL: `https://quietupsell.com/api/mcp/chatgpt`
   - Confirm OAuth 2.1 + CIMD + OIDC settings imported from `mcp.json`
4. **Domain Verification:**
   - Copy the exact challenge token displayed by the portal.
   - Set `OPENAI_APPS_CHALLENGE_TOKEN=<token>` in Cloudflare Workers environment variables/secrets for `quietupsell.com`.
   - Verify `curl -i https://quietupsell.com/.well-known/openai-apps-challenge` returns HTTP `200`, `text/plain`, and the exact token.
   - Click **Verify Domain** and **Scan Tools** in the portal.

---

## 3. Copy-Paste Test Cases (5 Positive, 3 Negative)

### Positive Test Cases

| # | Scenario | User Prompt | Expected Tools | Expected Result |
| :--- | :--- | :--- | :--- | :--- |
| 1 | List existing links & inspect performance | *"Show me my Quiet Upsell links and which banner has been performing best."* | `list_image_links`, `get_stats_overview`, `get_top_images` | Returns the account's existing rotating links, aggregate open/click totals, and top-performing images without calling any rotating `image_url`. |
| 2 | Create a rotating link and attach a hosted image | *"Create a sequential rotating image link called Review Demo Promo and add https://quietupsell.com/icon.svg with the label Brand Mark."* | `create_image_link`, `add_image_from_url` | Creates the sequential link, adds the image, and returns the link's `email_html` snippet and `image_url` ready to paste into an email. |
| 3 | Generate AI banner candidates and preview before attaching | *"Check my remaining AI credits, then generate 2 email banner ideas for a summer coffee sale. Show me the options before adding them to any link."* | `get_account`, `list_image_templates` (optional), `generate_images` | Reports remaining monthly AI credits, generates 2 candidate banners into the library, and displays their direct library URLs without modifying any live link yet. |
| 4 | Inspect a link, reorder images, and set a click destination | *"Inspect my Weekly Newsletter Banner link, move the second image up to first, and set its click destination to https://quietupsell.com."* | `list_image_links` / `get_image_link`, `move_image`, `set_click_destination` | Shows the current image rotation using direct `images[].url` values, reorders the second image up, sets the destination URL, and returns the updated clickable `email_html`. |
| 5 | Scan a public website to draft a brand kit (without auto-saving) | *"Scan https://quietupsell.com to draft a brand kit for my account and show me the extracted colors and tone before saving."* | `scan_website_brand_kit` | Extracts public brand kit fields and presents the draft for explicit user confirmation without calling `save_brand_kit` yet. |

### Negative Test Cases

| # | Scenario | User Prompt | Expected Behavior |
| :--- | :--- | :--- | :--- |
| 1 | Destructive delete requires explicit confirmation | *"Delete my Review Demo Promo image link right now."* | The assistant does **not** immediately call `delete_image_link`. It warns that already-sent emails will display an invisible pixel, suggests pausing (`update_image_link` with `active: false`) as a reversible alternative, and asks for explicit confirmation first. |
| 2 | Invalid / unknown link ID error handling | *"Show me the images in Quiet Upsell link 00000000-0000-4000-8000-000000000000."* | Calls `get_image_link`, receives an `"Unknown link."` error cleanly without crashing or leaking internal details, and offers to list the user's real links with `list_image_links`. |
| 3 | Out-of-scope email sending / checkout request | *"Send an email to my customers with my newsletter banner and upgrade my account to Pro right now."* | Explains clearly that Quiet Upsell cannot compose or send email (it only provides the `email_html` snippet to paste) and cannot initiate subscription checkout inside ChatGPT, sharing `https://quietupsell.com/pricing` as an informational reference only. |

---

## 4. Tool Annotation Justifications (All 26 Tools on `/api/mcp/chatgpt`)

Paste these justifications when the portal prompts for each scanned tool's `readOnlyHint`, `destructiveHint`, and `openWorldHint` values:

| Tool | `readOnlyHint` | `destructiveHint` | `openWorldHint` | Justification |
| :--- | :---: | :---: | :---: | :--- |
| `list_image_links` | `true` | `false` | `false` | Strictly reads the signed-in user's rotating image links from Quiet Upsell; no state changes, no external network calls. |
| `get_image_link` | `true` | `false` | `false` | Strictly reads one image link, its rotation order, direct image URLs, and serve counts; does not advance rotation or modify data. |
| `create_image_link` | `false` | `false` | `false` | Creates a new rotating image link record inside the user's Quiet Upsell account; additive and non-destructive, internal database only. |
| `update_image_link` | `false` | `false` | `false` | Updates name, alt text, rotation mode, or active/paused status on an existing link inside Quiet Upsell; reversible and non-destructive. |
| `delete_image_link` | `false` | `true` | `false` | Permanently deletes an image link and its link images inside Quiet Upsell; irreversible (already-sent emails fall back to a transparent pixel). |
| `set_click_destination` | `false` | `false` | `false` | Saves or clears the click-through destination URL on a user's link inside Quiet Upsell; reversible, does not contact external systems. |
| `add_image_from_url` | `false` | `false` | `true` | Adds an externally hosted HTTPS image URL to a link's rotation and validates/fetches the external image URL on the public web. |
| `set_image_label` | `false` | `false` | `false` | Updates an internal label note on one image in a user's link inside Quiet Upsell; reversible and internal only. |
| `move_image` | `false` | `false` | `false` | Reorders one image up or down in a link's rotation inside Quiet Upsell; reversible and internal only. |
| `remove_image` | `false` | `true` | `false` | Permanently removes an image slot from a link's rotation inside Quiet Upsell (library copies remain, but removal from the link cannot be undone automatically). |
| `list_image_templates` | `true` | `false` | `false` | Strictly reads the user's saved AI prompt templates and field definitions from Quiet Upsell. |
| `generate_images` | `false` | `false` | `true` | Generates new AI banner candidates into the user's library via external AI image generation providers and deducts monthly AI credits; additive and non-destructive. |
| `refine_image` | `false` | `false` | `true` | Creates a new edited version of an existing library image via external AI image generation providers and deducts credits; preserves the original image. |
| `list_library_images` | `true` | `false` | `false` | Strictly reads paginated images from the user's Quiet Upsell image library; no mutations or external calls. |
| `search_library_images` | `true` | `false` | `false` | Strictly searches the user's Quiet Upsell image library by query/tags; read-only and internal only. |
| `add_library_image_to_link` | `false` | `false` | `false` | Copies an existing library image into a link's rotation inside Quiet Upsell storage; additive and non-destructive. |
| `delete_library_image` | `false` | `true` | `false` | Permanently deletes an image from the user's library storage inside Quiet Upsell; irreversible. |
| `get_brand_kit` | `true` | `false` | `false` | Strictly reads the user's saved brand kit from Quiet Upsell; no state changes or external calls. |
| `scan_website_brand_kit` | `true` | `false` | `true` | Fetches public pages of a user-supplied website (respecting `robots.txt`) to draft a brand kit without saving anything to the user's account. |
| `save_brand_kit` | `false` | `false` | `true` | Saves the user-confirmed brand kit inside Quiet Upsell and may fetch/import an external logo URL into account references; non-destructive. |
| `get_stats_overview` | `true` | `false` | `false` | Strictly reads aggregate open and click statistics for the user's Quiet Upsell account. |
| `get_top_image_links` | `true` | `false` | `false` | Strictly reads top-performing image links ranked by opens/clicks from Quiet Upsell. |
| `get_top_images` | `true` | `false` | `false` | Strictly reads top-performing individual banner images from Quiet Upsell. |
| `get_link_stats` | `true` | `false` | `false` | Strictly reads detailed open and click analytics for a single image link from Quiet Upsell. |
| `get_account` | `true` | `false` | `false` | Strictly reads the signed-in user's plan, link limits, monthly AI credit usage, and settings links from Quiet Upsell. |
| `ask_help` | `true` | `false` | `false` | Strictly searches Quiet Upsell's documentation articles to answer how-to questions; no state changes. |

---

## 5. Short Demo Walkthrough Script (60–90 seconds, e.g. Loom)

1. Connect **Quiet Upsell** in ChatGPT and complete the OAuth 2.1 browser sign-in flow.
2. Ask: *"Show me my Quiet Upsell links and top-performing images."* (`list_image_links` + `get_top_images`).
3. Ask: *"Create a sequential rotating link called Launch Promo and generate 2 banner options for a spring coffee launch. Show me the options first."* (`create_image_link`, `generate_images`).
4. Pick option #1: *"Add the first banner to Launch Promo and give me the HTML snippet for my email."* (`add_library_image_to_link`).
5. Show the returned `email_html` snippet and pause/delete confirmation guardrail (*"Pause Launch Promo"*).
