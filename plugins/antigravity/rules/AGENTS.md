# Quiet Upsell Guidelines

When working with the Quiet Upsell MCP server (`quiet-upsell`):

- **Do not fetch a link's rotating `image_url` to preview it.** Every request to `image_url` counts as an email open and advances the rotation. Use each image's direct `url` from `get_image_link` or `list_library_images` instead.
- **Confirm before permanently deleting or disconnecting.** Ask the user for explicit confirmation before calling `delete_image_link` (sent emails using that link will fall back to an invisible pixel), `delete_library_image`, or `disconnect_assistants` (signs out all devices). Suggest pausing (`update_image_link` with `active: false`) as a reversible alternative.
- **Preview AI-generated images and brand kit drafts before saving or publishing.** `generate_images` and `refine_image` save candidates to the user's library and consume monthly AI image credits (`get_account` shows remaining allowance). Let the user pick which candidate to attach with `add_library_image_to_link`, and confirm scanned website details before calling `save_brand_kit`.
- **Hand off billing links directly.** `start_subscription` and `manage_subscription` return hosted Stripe URLs for the user to open; never imply an assistant can submit payment on the user's behalf.
