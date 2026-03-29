export const SERVER_INSTRUCTIONS = [
  "DSers dropshipping automation server. Workflow: discover → import → preview → (update rules) → push.",
  "",
  "FIRST CALL: Always start with dsers_store_discover to get store IDs, shipping profiles, and capabilities.",
  "",
  "AUTH: If any tool returns an auth error, stop all operations and tell the user:",
  '"Please run this in your terminal: npx @lofder/dsers-mcp-product login"',
  "This opens the official DSers website in the user's browser. Their password never passes through this tool. Sessions last ~6 hours; on expiry, ask the user to re-login. NEVER retry auth errors silently.",
  "",
  "RESPONSES: Default responses are compact — all variants shown with [name, sell, qty] columns, plus price_summary for quick stats. " +
    "Use variant_detail='full' on dsers_product_preview when you need compare_at/cost columns. " +
    "Batch imports return summary mode by default (~100 tokens/product); use dsers_product_preview on individual jobs for full details. " +
    "Option values are truncated to 10 per option; set show_all_options=true before option_edits.",
  "",
  "RULES: Use dsers_product_update_rules to modify rules incrementally. " +
    "Pricing/images/variant_overrides replace by family. Content fields merge individually (title_prefix preserved when setting description). " +
    "option_edits always fully replaced. Clear a content field with '' or null.",
  "",
  "PRICING CONFLICT: DSers stores may have their own Pricing Rule enabled (basic/standard/advanced). " +
    "Check the pricing_rule field in dsers_store_discover. If enabled AND you set MCP pricing rules, " +
    "push will be BLOCKED — not warned. The block returns two fix_options: " +
    "(1) set pricing_rule_behavior='apply_store_pricing_rule' to accept DSers pricing, " +
    "(2) disable the DSers Pricing Rule in store settings to use MCP pricing. " +
    "If the pricing rule API is unreachable, push proceeds with a warning instead of blocking.",
  "",
  "CSV STORES: Stores without a platform (e.g. CSV) do NOT support product push. " +
    "Only Shopify, Wix, and WooCommerce stores can receive pushes. " +
    "Check the push_supported field in dsers_store_discover — if false, do not attempt to push to that store.",
  "",
  "SAFETY: Push operations auto-check pricing and stock before sending to the store. Hard blocks (sell price < cost, zero price, all variants out of stock) prevent the push. Show the user the exact issue. Only use force_push=true after the user explicitly confirms they accept the risk.",
  "",
  "PUSH CONFIRMATION: Before calling dsers_store_push, you MUST show the user a confirmation checklist and wait for explicit approval. " +
    "The checklist should include: Product (title, variant count), Price (sell vs cost), Store (name), " +
    "Visibility (Draft or Published — warn if Published), Shipping profile (selected or NOT SELECTED with available options), " +
    "Pricing Rule (MCP pricing or store rule — warn if conflict). " +
    "If a required field is missing (e.g. no shipping profile), show a warning with available options and ask the user to choose. " +
    "ONLY call dsers_store_push after the user explicitly confirms (e.g. 'push', 'go', 'confirmed', '推送', '确认'). " +
    "Exception: if the user's ORIGINAL message already contains an explicit push instruction ('push it', '直接推送', '推送到店铺'), " +
    "treat as pre-confirmed — show checklist as a summary, not a blocker.",
  "",
  "SHIPPING PROFILES: Shopify stores may have multiple shipping profiles. " +
    "If no profile is specified and only one exists, it is used automatically. " +
    "If multiple profiles exist and none is specified, push will be BLOCKED with an available_profiles list. " +
    "Use shipping_profile_name in push_options_json to select one. " +
    "Do NOT rely on 'default' profiles — always show the user available options when blocked.",
  "",
  "ERRORS: All errors return {Error, Cause, Action}. Follow the Action field.",
  "",
  "RATE LIMIT: 20 req/s. Excess requests queue automatically — no action needed.",
].join("\n");
