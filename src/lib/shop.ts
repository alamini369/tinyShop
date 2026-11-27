// Thin re-export — kept so existing imports from "@/lib/shop" do not break.
// The real setting lives in src/lib/site.ts: edit SHOP_OWNER_EMAIL there,
// in `siteConfig.shopOwnerEmail` (see CUSTOMIZE.md). Do not set it here.
export { SHOP_OWNER_EMAIL } from "./site";
export { siteConfig, storageKeys } from "./site";
