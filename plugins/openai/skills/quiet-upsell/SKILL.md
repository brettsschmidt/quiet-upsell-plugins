---
name: quiet-upsell
description: Create and manage Quiet Upsell rotating email image links, on-brand AI banners, brand kits, and open analytics through the Quiet Upsell MCP server. Use when the user wants to build or update rotating email banners, add or reorder images, configure a brand kit, generate or refine promotional banners, or inspect link performance.
---

# Quiet Upsell

Quiet Upsell lets users create **rotating image links** for email—a single image URL that serves a different banner each time an email is opened—plus manage brand kits, generate on-brand AI banners, and review open and click performance.

## Core Workflows

### 1. Set Up a Brand Kit (Optional First Step)
1. Call `get_brand_kit` to check whether the user already has a confirmed brand kit.
2. If not, offer to scan their public website with `scan_website_brand_kit`.
3. **Show the extracted brand kit draft to the user and ask them to confirm or edit every field before calling `save_brand_kit`.**

### 2. Create a Rotating Email Banner Link
1. Call `create_image_link` with a descriptive `name` and `mode` (`"sequential"` or `"random"`).
2. Add images to the link:
   - From existing public HTTPS URLs: call `add_image_from_url`.
   - From existing library images: call `list_library_images` or `search_library_images`, then `add_library_image_to_link`.
   - By generating new banners: follow Workflow 3 below first.
3. Optionally label images (`set_image_label`), reorder them (`move_image`), or configure a click-through URL (`set_click_destination`).
4. Return the link's `email_html` snippet and `image_url` so the user can paste it into their email or email signature.

### 3. Generate and Refine AI Banners
1. Check remaining monthly AI image credits with `get_account` when generating multiple candidates.
2. Call `list_image_templates` to check for existing reusable prompt templates and fields.
3. Call `generate_images` to create candidate banners in the user's library.
4. **Always show the generated library image URLs to the user before attaching one to a live link.**
5. If edits are requested, call `refine_image` on the chosen `library_image_id`.
6. Once the user picks a banner, attach an email-sized copy to a link with `add_library_image_to_link`.

### 4. Manage Existing Links and Check Performance
- List links and totals: `list_image_links`
- Inspect one link's rotation order, labels, and serve counts: `get_image_link`
- Rename, change alt text, switch rotation mode (`sequential` / `random`), or pause/resume: `update_image_link`
- Reorder images (`move_image`), update labels (`set_image_label`), or remove an image from a link (`remove_image`)
- Inspect account-wide or per-link performance: `get_stats_overview`, `get_top_image_links`, `get_top_images`, `get_link_stats`
- Look up product how-to guidance: `ask_help`

## Safety & Guardrails

- **Never fetch or preview a rotating `image_url`:** Requesting a link's `image_url` increments its open count and advances the rotation. Always inspect individual images using their direct `images[].url` from `get_image_link` or `list_library_images`.
- **Confirm before permanent deletes:** Always ask the user for explicit confirmation before calling `delete_image_link` (already-sent emails fall back to an invisible pixel) or `delete_library_image`. Mention that pausing a link via `update_image_link` with `active: false` is reversible.
- **Plan limits:** If a tool reports that the user has reached their plan limit, inspect current usage with `get_account`, explain the limit clearly, suggest freeing a slot if appropriate, and share `https://quietupsell.com/pricing` as an informational reference without initiating checkout.
- **No email access:** Quiet Upsell tools never read, compose, or send email; they only generate the image URL and HTML snippet for the user to paste.
