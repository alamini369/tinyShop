# Verdant Bowl — Data Schema

All data is local: constants in TypeScript files, plus browser
localStorage at runtime. There is no database and no API.

## Catalogue — `src/lib/products.ts`

### `Category`

```ts
export type Category = "greens" | "grains" | "noodles";
```

### `Product`

```ts
export interface Product {
  slug: string;          // URL-safe id, e.g. "rainbow-crunch-bowl"
  name: string;          // display name
  price: number;         // plain amount in Tk, e.g. 11.5 = Tk 11.50
  calories: number;      // kcal per bowl
  protein: number;       // grams of protein per bowl
  tag: string;           // short badge, e.g. "Vegan", "High protein"
  category: Category;    // greens | grains | noodles
  categoryLabel: string; // display label, e.g. "Greens"
  description: string;   // one line shown on cards and product pages
  ingredients: string[]; // shown on the product page
  image: string;         // path under /images/
  alt: string;           // image alt text
  searchText: string;    // extra keywords for menu search
}
```

### `CATEGORIES`

```ts
export const CATEGORIES: { id: Category | "all"; label: string }[] = [
  { id: "all", label: "All bowls" },
  { id: "greens", label: "Greens" },
  { id: "grains", label: "Grains" },
  { id: "noodles", label: "Noodles" },
];
```

### Current products (6)

| slug | name | price | kcal | protein | tag | category |
| --- | --- | --- | --- | --- | --- | --- |
| rainbow-crunch-bowl | Rainbow Crunch Bowl | 11.50 | 420 | 9 | Vegan | greens |
| golden-grain-bowl | Golden Grain Bowl | 12.75 | 540 | 16 | Filling | grains |
| charred-chicken-caesar | Charred Chicken Caesar | 13.25 | 480 | 32 | High protein | greens |
| sesame-noodle-toss | Sesame Noodle Toss | 11.95 | 510 | 13 | Served cold | noodles |
| market-garden-bowl | Market Garden Bowl | 10.95 | 390 | 8 | Changes daily | greens |
| avocado-green-bowl | Avocado Green Bowl | 12.25 | 450 | 11 | Vegan | greens |

**Prices are relabelled, not converted.** The numbers above are the
old dollar amounts, now shown in Tk (e.g. Tk 11.50). Real Tk prices
are still needed — see `plan.md`. Change a price by editing the
`price` field (stored as a plain amount in Tk, e.g. Tk 11.50 is
`11.5`); every display goes through `formatPrice()`:

```ts
export function formatPrice(n: number): string {
  // n is a plain amount in Tk; e.g. 11.5 becomes "Tk 11.50"
  return `${siteConfig.currencyLabel} ${n.toFixed(2)}`;
}
```

Helpers: `getProduct(slug)` (finds a product or `undefined`),
`DELIVERY_FEE` and `EXTRA_TOPPING_PRICE` (re-exported from
`site.ts`).

All money values — product price, delivery fee, topping price —
are stored as plain amounts in Tk and formatted only at display time
via `formatPrice()`, which adds the currency label and always shows
two decimals (`120` becomes `Tk 120.00`).

### `Testimonial`

```ts
export interface Testimonial {
  quote: string;
  name: string;   // e.g. "Maya R."
  note: string;   // e.g. "office lunch regular"
}
```

3 testimonials in `TESTIMONIALS` (see `content.md`).

### `JournalPost`

```ts
export interface JournalPost {
  slug: string;
  title: string;
  text: string;
  image: string;
  alt: string;
}
```

3 posts in `JOURNAL` (see `content.md`).

## Site config — `src/lib/site.ts`

`siteConfig` (type `SiteConfig = typeof siteConfig`) is the single
source of truth for everything that is not a product:

| Field | Type | Current value |
| --- | --- | --- |
| `brandName` | string | "Verdant Bowl" |
| `brandSlug` | string | "verdant-bowl" (drives storage keys) |
| `tagline` | string | "Fresh Salads, Chopped Daily" |
| `siteTitle` / `siteDescription` | string | page title / meta description |
| `heroEyebrow` | string | "Salad bar · Open daily 10 am – 9 pm" |
| `heroTitleBefore` / `heroTitleEm` / `heroTitleAfter` | string | "Fresh salads, " / "chopped to order" / ", every morning." |
| `heroIntro` | string | hero paragraph (see `content.md`) |
| `heroBadge` | string | "Cut this morning" (unused since the hero photo was removed) |
| `heroCaptionLabel` | string | "Today" (unused since the hero photo was removed) |
| `heroProductSlug` | string | "rainbow-crunch-bowl" (unused since the hero photo was removed) |
| `heroImage` / `heroImageAlt` | string | "/images/rainbow-crunch.jpg" + alt (unused since the hero photo was removed) |
| `claims` | string[3] | the 3 claim card titles (card text lives in `src/app/page.tsx` — keep in sync) |
| `ribbonText` | string | "FRESH  •  CHOPPED  •  DAILY  •  " |
| `aboutKicker` / `aboutTitle` / `aboutIntro` | string | about page copy |
| `address` / `hours` / `hoursShort` / `pickupAddress` | string | "14 Market Lane" / "Open daily, 10 am – 9 pm" / "10 am – 9 pm" / "14 Market Lane" |
| `currencyLabel` | string | "Tk" |
| `deliveryFee` | number | 120 (Tk 120; flat, every delivery order) |
| `extraToppingPrice` | number | 0.75 (Tk 0.75) |
| `orderPrefix` | string | "VB" |
| `shopOwnerEmail` | string | "" (empty — not provided yet; do not invent one) |
| `socialLinks` | `{ label, href }[]` | [] (none for this shop) |
| `footerTagline` / `footerNote` | string | footer copy |
| `newsletterTitle` / `newsletterText` | string | "The Sunday menu letter" + text |
| `theme` | object | reference copy of the palette (live colours are the CSS variables in `globals.css`) |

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
  orderNumber: string;   // e.g. "VB-…" — see below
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
| `verdant-bowl-cart-v1` | `CartLine[]` |
| `verdant-bowl-orders-v1` | `PlacedOrder[]` (newest first) |
| `verdant-bowl-contact-v1` | contact form messages |
| `verdant-bowl-newsletter-v1` | newsletter signups |

## Validation rules

- Checkout: name, delivery address and phone are all required.
  No payment details are collected anywhere.
- Contact form: message saved in the browser only; nothing is
  sent to the shop.
- No user accounts, no passwords, no personal data leaves the
  browser except through the visitor's own email app (mailto),
  and only when the visitor presses Send.
