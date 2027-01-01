---
name: quiet-upsell
description: Manage Quiet Upsell rotating email image links, on-brand AI banners, brand kits, open and click analytics, click alerts, and account settings through the Quiet Upsell MCP server. Use when the user wants to create or update rotating email banners, scan a website for a brand kit, add or reorder images, generate or refine promotional banners, inspect link performance, or manage their Quiet Upsell account.
---

# Quiet Upsell

Quiet Upsell lets users create **rotating image links** for email—a single image URL that serves a different banner each time an email is opened—plus manage brand kits, generate and refine on-brand AI banners, inspect open/click performance, configure click alerts, and personalize offers per customer or segment.

## Core Workflows

### 1. Set Up a Brand Kit (Optional First Step)
1. Call `get_brand_kit` to see if the user already has a confirmed brand kit.
2. If not, offer to scan their public website with `scan_website_brand_kit`.
3. **Show the extracted draft to the user and confirm every field before calling `save_brand_kit`.**

### 2. Create a Rotating Email Banner Link
1. Call `create_image_link` with a descriptive `name` and `mode` (`"sequential"` or `"random"`).
2. Add images to the link:
   - From existing public HTTPS URLs: call `add_image_from_url`.
   - From stock photos (if configured): call `search_stock_photos`, credit the photographer and Unsplash, then `add_stock_photo`.
   - From existing library images: call `list_library_images` or `search_library_images`, then `add_library_image_to_link`.
   - By generating new banners: follow Workflow 3 below first.
3. Optionally set labels (`set_image_label`), reorder images (`move_image`), or configure a click destination (`set_click_destination`).
4. Return the link's `email_html` snippet and `image_url` so the user can paste it into their email or email signature.

### 3. Generate and Refine AI Banners
1. Check remaining monthly AI credit allowance with `get_account` if running multiple generations.
2. Call `list_image_templates` to see if the user already has brand templates and template fields.
3. Call `generate_images` to create candidate banners in the user's library.
4. **Always show the generated library image URLs to the user before adding one to a live link.**
5. If edits are requested, call `refine_image` on the chosen `library_image_id`.
6. Once the user picks a banner, attach an email-sized copy to a link with `add_library_image_to_link`.

### 4. Manage Existing Links, Analytics & Alerts
- List all links and open totals: `list_image_links`
- Inspect a single link's rotation order, labels, and per-image serve counts: `get_image_link`
- Reorder images (`move_image`), label images (`set_image_label`), or remove an image from a link (`remove_image`)
- Rename, update alt text, switch rotation mode (`sequential` / `random`), or pause/resume: `update_image_link`
- Review performance and top banners: `get_stats_overview`, `get_top_image_links`, `get_top_images`, `get_link_stats` (or `ask_stats_question` when enabled)
- Configure or inspect human-click alerts: `get_click_alert_settings`, `update_click_alert_settings`, `list_click_alerts`, `explain_click_alert`
- Look up product help articles: `ask_help`

### 5. Account & Plan Management
- Check email, current plan (`free`, `pro`, or `business`), link limits, and monthly AI credit usage: `get_account`
- Upgrade to Pro or Business (when billing tools are available): call `start_subscription` and hand the returned Stripe `checkout_url` to the user.
- Update card, view invoices, switch plans, or cancel: call `manage_subscription` and hand the returned `portal_url` to the user.

## Safety & Guardrails

- **Never fetch or preview a rotating `image_url`:** Requesting a link's `image_url` increments its open count and advances the rotation. Always inspect individual images using their own direct `images[].url` from `get_image_link` or `list_library_images`.
- **Confirm before destructive actions:** Always ask the user to confirm before calling `delete_image_link` (already-sent emails will display an invisible pixel), `delete_library_image`, or `disconnect_assistants` (which signs the user out of all browsers and devices). Mention that pausing a link via `update_image_link` (`active: false`) is reversible.
- **No automated payments:** Never claim to complete a payment directly. `start_subscription` and `manage_subscription` only return hosted Stripe links for the user to open and complete themselves.
- **No email access:** Quiet Upsell tools never read, compose, or send email; they only generate the image URL and HTML snippet for the user to paste.
