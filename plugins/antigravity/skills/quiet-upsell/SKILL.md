---
name: quiet-upsell
description: Manage Quiet Upsell rotating email image links, AI-generated email banners, open analytics, and subscription settings through the Quiet Upsell MCP server. Use when the user wants to create or update rotating email banners, add or reorder images, generate or refine promotional banners, check link open counts, or manage their Quiet Upsell account.
---

# Quiet Upsell

Quiet Upsell lets users create **rotating image links** for emails—a single image URL that serves a different banner each time an email is opened—plus generate and refine on-brand AI banners.

## Core Workflows

### 1. Create a Rotating Email Banner Link
1. Call `create_image_link` with a descriptive `name` (used as the `alt` text in `email_html`) and `mode` (`"sequential"` or `"random"`).
2. Add images to the link:
   - From existing online HTTPS URLs: call `add_image_from_url`.
   - From existing generated/uploaded library images: call `list_library_images`, then `add_library_image_to_link`.
   - By generating new banners: follow Workflow 2 below first.
3. Return the link's `email_html` snippet and `image_url` so the user can paste it into their email or email signature.

### 2. Generate and Refine AI Banners
1. Check remaining monthly AI quota with `get_account` if the user is running multiple generations.
2. Call `list_image_templates` to see if the user already has brand templates and template fields.
3. Call `generate_images` to create 1 to 4 candidate banners in the user's library.
4. **Show the generated library image URLs to the user before adding one to a live link.**
5. If edits are requested, call `refine_image` on the chosen `library_image_id`.
6. Once the user picks a banner, attach an email-sized copy to a link with `add_library_image_to_link`.

### 3. Manage Existing Links and Check Performance
- List all links and open totals: `list_image_links`
- Inspect a single link's rotation order and per-image serve counts: `get_image_link`
- Reorder images: `move_image`
- Rename, switch rotation mode (`sequential` / `random`), or pause/resume: `update_image_link`
- Remove an image from a link (keeps library copy): `remove_image`

### 4. Account & Plan Management
- Check email, current plan (`free` vs `pro`), link limits, and monthly AI image usage: `get_account`
- Upgrade to Pro: call `start_subscription` (`"monthly"` or `"yearly"`) and hand the returned Stripe `checkout_url` to the user.
- Update card, view invoices, or cancel: call `manage_subscription` and hand the returned `portal_url` to the user.

## Safety & Guardrails

- **Never fetch or preview a rotating `image_url`:** Requesting a link's `image_url` increments its open count and advances the rotation. Always inspect individual images using their own direct `images[].url` from `get_image_link` or `list_library_images`.
- **Confirm before destructive deletes:** Always ask the user to confirm before calling `delete_image_link` (already-sent emails will display an invisible pixel) or `delete_library_image`. Mention that pausing a link via `update_image_link` (`active: false`) is reversible.
- **No automated payments:** Never claim to complete a payment directly. `start_subscription` and `manage_subscription` only return hosted Stripe links for the user to open and complete themselves.
- **No email access:** Quiet Upsell tools never read, compose, or send email; they only generate the image URL and HTML snippet for the user to paste.
