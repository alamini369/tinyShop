# AquaZone — Architecture

## Overview

A static, no-backend Next.js 16 App Router shop. All pages are
pre-rendered at build time (`next build` → 22 pre-rendered routes:
20 pages plus the generated 404 and error pages; the 3 blog post
pages come from the `.md` files in `content/blog/`). There
is no server code, no API route, no database and no authentication.
Anything that changes at runtime (cart, orders, contact messages)
lives in the visitor's browser, in localStorage.

```
Visitor
  └─ Static pages (Next.js, pre-rendered)
       ├─ src/app/**        routes + layout + global CSS
       ├─ src/components/** Header, Footer, cards, cart drawer
       └─ src/lib/**        config, catalogue, cart state
  └─ Browser localStorage  cart, orders, contact messages
```

## Rendering

- **Framework:** Next.js 16.4.6, React 19.3.1, App Router, `src/`
  layout, TypeScript 5.5.4 with `strict: true` (`tsconfig.json`).
- **Pages:** every route is a static page. `/products/[slug]` uses
  `generateStaticParams()` over the products visible on the live site
  (`isVisibleOnSite()`), so today all 6 real fish product pages exist
  at build time; `sample: true` example items get no live page (they
  404 there, and the detail page also gates with `notFound()`).
- **Client vs server:** pages are server components by default.
  Interactivity lives in client components (`"use client"`):
  `src/lib/cart.tsx` (cart context), `CartDrawer`, `CartButton`,
  `Header` (hamburger menu, scroll-aware bar), `ProductCard`,
  `ProductDetail`, `ArrowWindow` (arrow leave-loop), the products page
  (search/sort state) and the checkout/contact forms. The four
  category pages are thin server wrappers around the server-rendered
  `CategoryPage` component.
- **No data fetching:** no `fetch`, no API routes, no external
  requests at runtime. The catalogue is imported as a constant.
- **Blog posts:** `.md` files in `content/blog/` are read at build
  time by `src/lib/blog.ts` (`gray-matter` + `marked`); each file
  becomes one pre-rendered page at `/blog/[slug]`. A file missing a
  title, date or text is skipped with a console warning.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Home: hero, ribbon, Fish-only preview, aquarium panel (`#how`), Fish Food/Medicine/Accessories preview, care panel, one-at-a-time testimonials with initials circles (`#stories`), journal |
| `/products` | All categories in grouped sections: search, sort, "Jump to" anchors |
| `/fish` | Fish category page, grouped by Guppies / Mollies / Community fish |
| `/fish-food` | Fish Food category page |
| `/medicine` | Medicine category page |
| `/accessories` | Accessories category page |
| `/products/[slug]` | One product (any category): price, description, size/age/tag, quantity, add to cart, related products |
| `/cart` | Cart page (fallback; the header cart icon opens the drawer instead) |
| `/checkout` | Delivery form → order confirmation with order number |
| `/about` | Care promise, facts, three-step "from our tank to yours" text |
| `/blog` | All aquarium notes from `content/blog/` (newest first) |
| `/blog/[slug]` | One post, pre-rendered from its `.md` file (404 if none) |
| `/contact` | Contact form (saved in the browser only) |

## Configuration-driven template

The app is built to be rebranded by editing two files:

- `src/lib/site.ts` — `siteConfig`: brand name/slug, tagline, hero
  copy, split-panel copy, ribbon text, about copy, address/hours,
  currency label, delivery fee, extra fish price, order prefix, owner
  email, footer copy, theme reference. `storageKeys` are derived
  from `brandSlug`, so a copied shop never shares a cart with the
  original.
- `src/lib/products.ts` — `PRODUCTS`, `MAIN_CATEGORIES`,
  `FISH_SUB_CATEGORIES`, the backwards-compatible `CATEGORIES`,
  `TESTIMONIALS`, plus `formatPrice()` (reads currency
  from `site.ts`) and the catalogue helpers (`getPublicProducts`,
  `getFishProducts`, `getNonFishProducts`,
  `getProductsByMainCategory`, `getFishProductsBySubCategory`,
  `getMainCategory`, `isVisibleOnSite`).
- `src/lib/shop.ts` — thin re-export from `site.ts`. Never set the
  owner email there.
- `CUSTOMIZE.md` — the step-by-step reuse guide; `README.md`
  points to it.

A grep check finds the brand name and slug in `site.ts` plus one
hard-coded button label, `Order from AquaZone`, in `src/app/page.tsx`
(the hero call to action). That label does not follow a rebrand
automatically, unlike the rest of the copy.

## State: cart

`src/lib/cart.tsx` — `CartProvider` (React context, wraps the app
in `src/app/layout.tsx`):

- `lines: CartLine[]` (`{ slug, qty }`), loaded from localStorage
  on mount; unknown slugs are dropped, a damaged saved cart is
  ignored and the cart starts empty. Saved back on every change.
- Derived values: `lines` (with product + line total), `count`,
  `subtotal`, `deliveryFee` (0 when the cart is empty, otherwise
  the flat fee), `total`.
- Actions: `add(slug, qty?)` (re-adding increases quantity, capped
  at 99), `remove(slug)`, `setQty(slug, qty)` (0 removes the line),
  `clear()`, plus drawer state `isCartOpen/openCart/closeCart` and
  `lastAdded` (for the "added" feedback).
- Orders: `saveOrder(order)` prepends a `PlacedOrder` to the
  orders list in localStorage. No order is ever sent anywhere by
  the app itself.

## Checkout flow

1. Visitor fills name, delivery address, phone (all required).
2. On submit the app builds a `PlacedOrder`:
   `orderNumber = <orderPrefix>-<Date.now().toString(36).toUpperCase()>`
   (e.g. `AZ-…`), `placedAt = new Date().toISOString()`,
   `fulfilment: "delivery"`, lines with name/qty/price snapshot,
   subtotal, delivery fee, total.
3. The order is saved with `saveOrder()` and the cart is cleared.
4. Confirmation page shows the order number and total.
5. If `shopOwnerEmail` is set, a mailto button opens the visitor's
   email app with a pre-filled order email (subject
   `New order <orderNumber>`). The visitor still has to press Send.
   If it is not set, the page shows copyable order text instead.

## Styling and layout

- One stylesheet: `src/app/globals.css` (~1770 lines). Theme colours
  are CSS variables in `:root`; `site.ts` carries a reference copy —
  change both together.
- Palette: blue hero gradient (`#eefaff → #dff3fb → #b9e3f5`),
  deep blue headlines (`#0e4a66`), orange accents (`#f2782c`),
  cream sections (`#f5fbff`), paper cards (`#ffffff`).
- Header: brand name only on the left; on the right, one bordered
  group in this order: search icon (no label), hamburger (3
  uneven-length lines), cart icon only (no label), Order Now last.
  Nav links live behind the hamburger on all screen sizes; the popup
  is 19rem wide with a fade/slide-down animation. Inside it,
  "Products" is an expandable group — a chevron button
  (`aria-expanded`/`aria-controls="navCategories"`, keyboard
  operable, auto-opens on category pages) reveals the four category
  pages. Header z-index 30, popup z-index 100 (above the hero),
  below the cart drawer overlay (40) / drawer (50). The bar is
  `position: sticky` and scroll-aware: scrolling down hides it with
  `translateY(-100%)`, any upward scroll brings back a slimmer bar
  (same layout space, hairline shadow, full-bleed band), and near
  the top it returns to the full bar. It stays visible while the
  menu is open or a control has keyboard focus. On the home page at
  desktop widths (761px and up) the header has no background of its
  own: `site-head--home` is transparent and the hero is pulled up
  behind it (`margin-top: -5.5rem` plus matching `padding-top`), so
  the navbar sits on the hero gradient. Mobile and all other pages
  keep the normal blue-light header band.
- Hero: `min-height: 80vh` (80% of the screen height), flex column,
  copy vertically centred. The fish photo is not shown in the hero,
  so the hero is centred text only.
- Ribbon: its own `<section class="ribbon">` between the hero and the
  fish section, with no negative margins or overlap. A straight
  solid-orange strip with no border, text scrolling straight along it
  on a 60s linear loop. `ribbonText` is repeated 32 times so the
  track is always wider than two screen widths and no gap appears
  during the loop.
- Hero copy is centred, max-width 48rem. Responsive breakpoint
  760px (stacked hero grid, adjusted paddings).
- Home product cards (the previews in both home sections,
  `.fish-card--reveal`): each is a single link to its product page, with
  the photo, name and a smaller plus icon. Hovering or
  keyboard-focusing the card replaces the photo with the product's
  description and price (`ProductCard`'s `hoverReveal` variant), turns
  the plus into an × on a black circle with the glyph in the page
  colour, and gives the card the cream page background so it blends
  in. Cards on `/products`, the category pages and the related cards
  on product pages keep the plain style and a separate plus-button
  link. First home section rule (owner): Fish-category products only
  (`getFishProducts()`); the second home section shows only the other
  categories (`getNonFishProducts()`), max four, with a friendly
  coming-soon note when empty.
- Arrow buttons: the three home buttons with an arrow (hero "Order
  from AquaZone" and the two pink "Order Now" buttons) share one
  rule — the arrow sits in a small overflow-hidden `.arrow-window`
  right after the text; hover plays `arrow-loop` once, pointer-leave
  plays the mirror `arrow-loop-back` once (toggled by the
  `ArrowWindow` client component, since CSS cannot detect leave). Both
  run 0.5s and respect `prefers-reduced-motion`. Buttons without
  arrows ("View cart", navbar buttons) are untouched.
- Home aquarium panel (`#how`, replacing the old facts section): a
  full-width two-column grid — dark `var(--cocoa)` copy half (heading,
  text, pink `Order Now` button, line-art fish doodles) and a photo half —
  with a pink circular seal overlapping the seam. Copy and image path
  live in `site.ts`; it collapses to one column below 760px with the
  photo above the copy and the seal in the bottom-right corner.
- `prefers-reduced-motion`: ribbon scroll and nav popup animation are
  disabled, the home-card reveal fade and plus-icon transitions are
  switched off, the arrow loops are disabled, smooth scrolling is
  off, and the sticky bar jumps instead of sliding.

## Images

Local placeholder images in `public/images/` (SVG fish drawings and
aquarium scenes) plus no external hotlinks. The fish SVG illustrations
replace the old food photos; swap in real photos when available. A few
legacy food/shop images and the unused step illustrations
(`step-catch.svg`, `step-pack.svg`, `step-deliver.svg`) are still in
the folder but no longer referenced by any page.

## Deployment

Any static host works: `npm run build` then serve `.next`
(`npm start`), or deploy to Vercel/Netlify as a normal Next.js app.
No environment variables, no secrets, no backend to provision.
`next.config.mjs` is minimal; `.gitignore` excludes
`node_modules/` and `.next/`.
