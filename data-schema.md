# AquaZone — Data Schema

All data is local: constants in TypeScript files, plus browser
localStorage at runtime. There is no database and no API.

## Catalogue — `src/lib/products.ts`

### Categories

```ts
export type MainCategory = "fish" | "fish-food" | "medicine" | "accessories";
export type FishSubCategory = "guppies" | "mollies" | "community";
export type Category = FishSubCategory; // backwards-compatible alias
```

Each main category has its own page: `/fish`, `/fish-food`, `/medicine`,
`/accessories`. Sub-categories (`FISH_SUB_CATEGORIES`, labels Guppies /
Mollies / Community fish) exist only inside Fish.

### `Product`

```ts
export interface Product {
  slug: string;            // URL-safe id, e.g. "rainbow-guppy"
  name: string;            // display name
  price: number;           // plain amount in Tk, e.g. 180 = Tk 180.00
  mainCategory: MainCategory;
  subCategory?: FishSubCategory; // fish only; omit otherwise
  categoryLabel: string;   // display label, e.g. "Guppies", "Fish food"
  size?: number;           // fish: length in cm
  sizeLabel?: string;      // others: e.g. "50 g pack", "For small tanks"
  age?: string;            // fish only, e.g. "Adult"
  tag: string;             // short badge, e.g. "Colourful", "Hardy"
  description: string;
  care: string[];          // fish: care notes; others: key details
  image: string;           // path under /images/
  alt: string;
  searchText: string;      // extra keywords for product search
  sample?: boolean;        // example item: preview only, hidden live
}
```

`sample: true` items are examples: they show in the owner's
`npm run dev` preview but are hidden on the live public site (category
pages, Products page, search, product pages, cart/checkout). See
`ADDING-PRODUCTS.md` for how to add real products.

### `CATEGORIES`

```ts
export const CATEGORIES: { id: Category | "all"; label: string }[] = [
  { id: "all", label: "All fish" },
  { id: "guppies", label: "Guppies" },
  { id: "mollies", label: "Mollies" },
  { id: "community", label: "Community fish" },
];
```

### Current products (6 real fish + 3 sample items)

Sample prices — replace them with real prices later.

| slug | name | price | size | age | tag | main / sub-category |
| --- | --- | --- | --- | --- | --- | --- |
| rainbow-guppy | Rainbow Guppy | 180.00 | 4 cm | Adult | Colourful | fish / guppies |
| neon-guppy | Neon Guppy | 200.00 | 4 cm | Adult | Live bearer | fish / guppies |
| black-molly | Black Molly | 260.00 | 7 cm | Adult | Hardy | fish / mollies |
| silver-molly | Silver Molly | 250.00 | 7 cm | Adult | Peaceful | fish / mollies |
| neon-tetra | Neon Tetra | 120.00 | 3 cm | Adult | Schooling | fish / community |
| orange-platy | Orange Platy | 160.00 | 5 cm | Adult | Live bearer | fish / community |
| example-fish-food | Sample — Tropical Flake Food | 250.00 | — (50 g pack) | — | For guppies & mollies | fish-food (sample) |
| example-medicine | Sample — Water Conditioner | 320.00 | — | — | Water care | medicine (sample) |
| example-accessory | Sample — Small Aquarium Filter | 1450.00 | — (For small tanks) | — | Everyday gear | accessories (sample) |

Money is stored as plain Tk amounts and formatted only at display time
via `formatPrice()`:

```ts
export function formatPrice(n: number): string {
  // n is a plain amount in Tk; e.g. 180 becomes "Tk 180.00"
  return `${siteConfig.currencyLabel} ${n.toFixed(2)}`;
}
```

On the home page each fish card is a single link to its product page;
hovering or focusing it shows `description` and `formatPrice(price)` over
the photo. The cards on `/products` and the related cards on product pages
show only the photo, name and plus button (no price).

Helpers: `getProduct(slug)` (finds a product or `undefined`),
`getPublicProducts()`, `getFishProducts()`, `getNonFishProducts()`
(fish-food + medicine + accessories, for the second home section),
`getProductsByMainCategory(id)`, `getFishProductsBySubCategory(id)`,
`getMainCategory(id)`, `isVisibleOnSite(product)` (hides `sample: true`
items everywhere except the owner's preview), `DELIVERY_FEE` and
`EXTRA_FISH_PRICE` (re-exported from `site.ts`). All catalogue lookups
go through `isVisibleOnSite`, so samples never reach the live site,
search, cart or checkout.

All money values — product price, delivery fee, extra-fish price —
are stored as plain amounts in Tk and formatted only at display time
via `formatPrice()`, which adds the currency label and always shows
two decimals (`120` becomes `Tk 120.00`).

### `Testimonial`

```ts
export interface Testimonial {
  quote: string;
  name: string;   // e.g. "Maya R."
  note: string;   // e.g. "first aquarium owner"
}
```

3 testimonials in `TESTIMONIALS` (see `content.md`). Shown one at a time
on the home page by `CircularTestimonials`; the big circle shows the
person's initials, worked out from `name` automatically (no extra field).

### Blog posts — `content/blog/*.md`, read by `src/lib/blog.ts`

One post = one `.md` file in `content/blog/`; the file name without
`.md` is the slug and the web address (`/blog/<slug>`). Each file
starts with a `---` block (`gray-matter` front matter), then the post
text (`marked` turns it into HTML):

```text
---
title: "Post title"          (required)
date: 2026-01-05             (required; newest first)
image: "/images/photo.jpg"   (optional)
alt: "what the photo shows"  (optional)
summary: "card text"         (optional; defaults to first paragraph)
---

Post text here. Blank line = new paragraph.
```

```ts
export interface BlogPost {
  slug: string;    // file name without .md
  title: string;
  date: string;    // "2026-01-05"
  image: string;   // "" when the post has no photo
  alt: string;
  summary: string; // card text (summary line or first paragraph)
  html: string;    // rendered body, own page only
}
```

Currently 3 posts (see `content.md`). `getAllPosts()` (newest first),
`getPostBySlug(slug)`, `getRecentPosts(n)`. A file missing a title,
a date or any text is skipped with a build warning. Owner guide:
`ADDING-BLOG-POSTS.md`.

## Site config — `src/lib/site.ts`

`siteConfig` (type `SiteConfig = typeof siteConfig`) is the single
source of truth for everything that is not a product:

| Field | Type | Current value |
| --- | --- | --- |
| `brandName` | string | "AquaZone" |
| `brandSlug` | string | "aquazone" (drives storage keys) |
| `tagline` | string | "Healthy Ornamental Fish, Delivered" (unused — the tab title uses `siteTitle`) |
| `siteTitle` / `siteDescription` | string | page title / meta description |
| `heroEyebrow` | string | "Ornamental fish · Delivery in Narayanganj" (unused — not rendered in the hero) |
| `heroTitleBefore` / `heroTitleEm` / `heroTitleAfter` | string | "Healthy fish, " / "delivered with care" / "" (empty — the h1 is two lines) |
| `heroIntro` | string | hero paragraph (see `content.md`) |
| `heroBadge` | string | "Packed with care" (unused since the hero photo was removed) |
| `heroCaptionLabel` | string | "Today" (unused since the hero photo was removed) |
| `heroProductSlug` | string | "rainbow-guppy" (unused since the hero photo was removed) |
| `heroImage` / `heroImageAlt` | string | "/images/guppy-rainbow.svg" + alt (unused since the hero photo was removed) |
| `panelTitle` / `panelText` | string | heading and paragraph of the home-page split panel |
| `panelBadge` | string | circular seal text ("HEALTHY FISH • CAREFULLY PACKED • ") |
| `panelImage` / `panelImageAlt` | string | photo path and alt text for that panel (`/images/fish-tank.svg` + alt) |
| `ribbonText` | string | "GUPPIES  •  MOLLIES  •  DELIVERY  •  " |
| `aboutKicker` / `aboutTitle` / `aboutIntro` | string | about page copy |
| `address` / `hours` | string | "Narayanganj, Bangladesh" / "Contact us for delivery times" (shown in the footer, About and Contact) |
| `hoursShort` / `pickupAddress` | string | "Delivery by arrangement" / "Narayanganj, Bangladesh" (unused — checkout is delivery only) |
| `currencyLabel` | string | "Tk" |
| `deliveryFee` | number | 120 (Tk 120; flat, every delivery order) |
| `extraFishPrice` | number | 80 (Tk 80) |
| `orderPrefix` | string | "AZ" |
| `shopOwnerEmail` | string | "" (empty — not provided yet; do not invent one) |
| `socialLinks` | `{ label, href }[]` | [] (none for this shop) |
| `footerTagline` / `footerNote` | string | footer copy |
| `theme` | object | reference copy of the palette, including the split panel's `cocoa`, `cocoaLine`, `blush`, `blushDark`, the button `price` / `priceDark`, the footer's `footerInk`, `footerLink`, `footerRule` and the focus ring's `focus` / `focusDark` (live colours are the CSS variables in `globals.css`) |

## Cart — `src/lib/cart.tsx`

### `CartLine` (what is stored)

```ts
export interface CartLine {
  slug: string;  // must match a Product.slug
  qty: number;   // 1–99
}
```

### `CartLineDetail` (what the UI uses)

```ts
export interface CartLineDetail extends CartLine {
  product: Product;
  lineTotal: number; // product.price * qty (all in Tk)
}
```

### Derived cart values

| Value | Rule |
| --- | --- |
| `count` | sum of quantities |
| `subtotal` | sum of line totals |
| `deliveryFee` | 0 when the cart is empty, otherwise the flat fee (`siteConfig.deliveryFee`, Tk 120) |
| `total` | `subtotal + deliveryFee` |

### Cart rules

- Adding a product that is already in the cart increases its
  quantity (capped at 99) instead of adding a second line.
- `setQty` to 0 removes the line. Quantity is clamped to 1–99.
- Adding an unknown slug is ignored.
- On load, saved lines with unknown slugs are dropped; a damaged
  saved cart is ignored and the cart starts empty.

## Orders — `src/lib/cart.tsx`

### `PlacedOrder`

```ts
export interface PlacedOrder {
  orderNumber: string;   // e.g. "AZ-…" — see below
  placedAt: string;      // ISO 8601 timestamp, new Date().toISOString()
  name: string;          // delivery name (required at checkout)
  phone: string;         // required at checkout
  address: string;       // delivery address (required at checkout)
  fulfilment: "delivery"; // delivery only — no pickup option
  lines: { slug: string; name: string; qty: number; price: number }[];  // price snapshot, plain Tk amount
  subtotal: number;
  deliveryFee: number;   // flat Tk 120
  total: number;         // subtotal + deliveryFee
}
```

- `orderNumber`: `` `${siteConfig.orderPrefix}-${Date.now().toString(36).toUpperCase()}` ``
- Line `price` is a snapshot of the product price at order time (as a
  plain Tk amount).
- `saveOrder(order)` prepends the order to the stored orders list
  (newest first). The order is still shown on screen even if saving
  fails.

## Browser storage — `storageKeys` (`src/lib/site.ts`)

Derived from `brandSlug`, so a copied shop never shares data with
the original. All values are JSON.

| Key | Value stored |
| --- | --- |
| `aquazone-cart-v1` | `CartLine[]` |
| `aquazone-orders-v1` | `PlacedOrder[]` (newest first) |
| `aquazone-contact-v1` | contact form messages |

## Validation rules

- Checkout: name, delivery address and phone are all required.
  No payment details are collected anywhere.
- Contact form: message saved in the browser only; nothing is
  sent to the shop.
- No user accounts, no passwords, no personal data leaves the
  browser except through the visitor's own email app (mailto),
  and only when the visitor presses Send.
